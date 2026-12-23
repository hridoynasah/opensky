// Render only the isolated Opensky windows. Never capture the user's desktop.
const { app, BrowserWindow, shell, systemPreferences } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "opensky-gallery-"));
app.setPath("userData", dir);
app.setVersion(require("../package.json").version);
app.getPreferredSystemLanguages = () => ["en-US"];
for (const name of [
  "OPENAI_API_KEY",
  "AI_GATEWAY_API_KEY",
  "OPENSKY_CUSTOM_API_KEY",
  "OPENSKY_CUSTOM_BASE_URL",
  "OPENROUTER_API_KEY",
  "ANTHROPIC_API_KEY",
  "DEEPSEEK_API_KEY",
  "TRUSTEDROUTER_API_KEY",
  "GEMINI_API_KEY",
  "HYPRLAND_INSTANCE_SIGNATURE",
  "OPENSKY_MODEL",
])
  delete process.env[name];
const output =
  process.argv[2] || path.resolve(__dirname, "../docs/screenshots");
fs.mkdirSync(output, { recursive: true });
// Deterministic sample provider metadata. No real key, login, prompt or audio.
require("../app/codex").Server = class {
  async account() {
    return true;
  }
  async request() {
    return {
      data: [
        {
          model: "gpt-6.3-astra",
          serviceTiers: [{ id: "priority", name: "Fast" }],
          inputModalities: ["image", "audio"],
          isDefault: true,
        },
        {
          model: "gpt-6.1-terra",
          serviceTiers: [],
          inputModalities: ["image"],
        },
      ],
    };
  }
  close() {}
};
require("../app/login").Login.prototype.status = () => ({
  available: true,
  enabled: false,
  error: "",
});
// Every permission looks granted. Nothing asks the system or opens a page.
shell.openExternal = async () => {};
if (process.platform === "darwin") {
  systemPreferences.getMediaAccessStatus = () => "granted";
  systemPreferences.isTrustedAccessibilityClient = () => true;
}
fs.writeFileSync(
  path.join(dir, "preferences.json"),
  JSON.stringify({
    onboarded: true,
    provider: "chatgpt",
    models: { chatgpt: "gpt-6.1-terra" },
    model: "gpt-6.1-terra",
    reviewMode: "matters",
    localVoice: true,
  }),
);
require("../app/main");
app
  .whenReady()
  .then(async () => {
    await wait(950);
    const find = (name) =>
      BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().endsWith(`/${name}.html`),
      );
    async function shot(name, page, code) {
      const win = find(page);
      await win.webContents.executeJavaScript(code + ";0", true);
      await wait(1600);
      const png = await win.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    await shot("bar", "bar", "input.blur()");
    await shot(
      "bar-typing",
      "bar",
      'input.value="Where did I go over budget?";refresh();input.blur()',
    );
    await shot(
      "bar-reply",
      "bar",
      'input.value="";finish({kind:"reply",text:"You’re over in two places:\\n- **Groceries** by 142\\n- **Eating out** by 141\\n\\nThe rest is on track."});input.blur()',
    );
    for (const page of ["main", "ai", "voice", "ask", "access", "more"])
      await shot("settings-" + page, "bar", `openSettings("${page}")`);
    await find("bar").webContents.executeJavaScript(
      'closeSettings();sky.invoke("openSetup","welcome");0',
    );
    await wait(1200);
    for (const step of ["welcome", "ai", "key", "access", "shortcut", "ready"])
      await shot("setup-" + step, "setup", `go("${step}")`);
    app.exit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
