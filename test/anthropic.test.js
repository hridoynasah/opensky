const test = require("node:test");
const assert = require("node:assert/strict");
const { Anthropic, anthropicModels } = require("../app/anthropic");
const { checkKey } = require("../app/connections");
const {
  defaults,
  availableKey,
  readKey,
  saveConfig,
} = require("../app/providers");
const { translate } = require("../app/i18n");

const stream = (...events) =>
  new Response(
    events
      .map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`)
      .join(""),
    { headers: { "Content-Type": "text/event-stream" } },
  );
const block = (index, content_block, ...deltas) => [
  { type: "content_block_start", index, content_block },
  ...deltas.map((delta) => ({ type: "content_block_delta", index, delta })),
  { type: "content_block_stop", index },
];
const text = (index, ...parts) =>
  block(
    index,
    { type: "text", text: "" },
    ...parts.map((text) => ({ type: "text_delta", text })),
  );
const thinking = (index) =>
  block(
    index,
    { type: "thinking", thinking: "", signature: "" },
    { type: "signature_delta", signature: "bound" },
  );
const scroll = [{ action: "scroll", effect: "none", dy: 600 }];
function call(index, steps = scroll, id = "toolu_1", name = "desktop") {
  const json = typeof steps === "string" ? steps : JSON.stringify({ steps });
  return block(
    index,
    { type: "tool_use", id, name, input: {} },
    { type: "input_json_delta", partial_json: "" },
    { type: "input_json_delta", partial_json: json.slice(0, 9) },
    { type: "input_json_delta", partial_json: json.slice(9) },
  );
}
const start = { type: "message_start", message: { role: "assistant" } };
const stop = (stop_reason) => [
  { type: "message_delta", delta: { stop_reason } },
  { type: "message_stop" },
];

function client(request, overrides = {}) {
  const log = { done: [], errors: [], statuses: [], acts: [] };
  let frames = 0;
  const bot = new Anthropic(
    "sk-ant-synthetic",
    {
      model: defaults.anthropic,
      preferences: "Be brief.",
      arm() {},
      cancel() {},
      status: (text) => log.statuses.push(text),
      frame: async () => "data:image/jpeg;base64,frame" + ++frames,
      act: async (steps) => void log.acts.push(steps),
      error: (text) => log.errors.push(text),
      done: (text) => log.done.push(text),
      ...overrides,
    },
    request,
  );
  return { bot, log };
}

test("Claude gets the Messages format and only the newest screen", async () => {
  const bodies = [];
  const { bot, log } = client(async (url, init) => {
    assert.equal(url, "https://api.anthropic.com/v1/messages");
    assert.equal(init.redirect, "error");
    assert.equal(init.headers["x-api-key"], "sk-ant-synthetic");
    assert.equal(init.headers["anthropic-version"], "2026-10-21");
    assert.equal(init.headers.Authorization, undefined);
    bodies.push(JSON.parse(init.body));
    return bodies.length === 1
      ? stream(
          start,
          { type: "ping" },
          ...thinking(0),
          ...text(1, "Scrolling."),
          ...call(2),
          ...stop("tool_use"),
        )
      : stream(start, ...text(0, "All ", "done"), ...stop("end_turn"));
  });
  await bot.ask("Go down");
  assert.deepEqual(log.errors, []);
  assert.deepEqual(log.acts, [scroll]);
  assert.deepEqual(log.done, ["All done"]);
  assert(log.statuses.includes("All done"));

  const [first, second] = bodies;
  assert.equal(first.model, "claude-haiku-5-5");
  assert.equal(first.stream, true);
  assert.deepEqual(first.output_config, { effort: "low" });
  assert.match(first.system, /Be brief\./);
  assert.equal(first.tools[0].name, "desktop");
  assert.equal(first.tools[0].input_schema.type, "object");
  assert.equal(first.tool_choice.disable_parallel_tool_use, true);
  assert.deepEqual(first.messages, [
    {
      role: "user",
      content: [
        { type: "text", text: "Go down" },
        {
          type: "image",
          source: { type: "base64", media_type: "image/jpeg", data: "frame1" },
        },
      ],
    },
  ]);
  assert.deepEqual(
    second.messages.map(({ role }) => role),
    ["user", "assistant", "user"],
  );
  // Thinking is only valid next to the picture it came from.
  assert.deepEqual(second.messages[1].content, [
    { type: "text", text: "Scrolling." },
    {
      type: "tool_use",
      id: "toolu_1",
      name: "desktop",
      input: { steps: scroll },
    },
  ]);
  assert.deepEqual(second.messages[2].content[0], {
    type: "tool_result",
    tool_use_id: "toolu_1",
    content: "Executed",
  });
  assert(!JSON.stringify(second.messages).includes("frame1"));
  assert(JSON.stringify(second.messages).includes("frame2"));
});

test("Claude replies that stop early, fail or ask for two actions never act", async () => {
  for (const events of [
    [start, ...call(0)],
    [start, ...call(0), { type: "message_stop" }],
    [start, ...call(0), ...stop("max_tokens")],
    [start, ...call(0), ...stop("end_turn")],
    [start, ...call(0), ...stop("refusal")],
    [start, ...call(0), ...stop("schema_enforcement_failed")],
    [start, ...call(0).slice(0, -1), ...stop("tool_use")],
    [start, ...call(0), { type: "error", error: { message: "secret" } }],
    [start, ...call(0), ...call(1, scroll, "toolu_2"), ...stop("tool_use")],
    [start, ...call(0, scroll, "toolu_1", "shell"), ...stop("tool_use")],
    [start, ...call(0, '{"steps":[{"action":"secret"}]}'), ...stop("tool_use")],
    [start, ...call(0, '{"steps":"secret'), ...stop("tool_use")],
    [start, ...text(0, "Partly"), ...stop("max_tokens")],
    [start, ...text(0, "Hi"), ...stop("tool_use")],
    [start, ...stop("end_turn")],
  ]) {
    const { bot, log } = client(async () => stream(...events), {
      act: assert.fail,
    });
    await bot.ask("Do it");
    assert.equal(log.errors.length, 1, JSON.stringify(events));
    assert(!log.errors[0].includes("secret"));
    assert.deepEqual(log.done, []);
  }
});

test("a request Claude declines says so in the person's language", async () => {
  const { bot, log } = client(async () => stream(start, ...stop("refusal")));
  await bot.ask("Do it");
  const [message] = log.errors;
  assert.match(message, /^Claude declined this request\./);
  for (const locale of ["ko", "zh-Hans", "zh-Hant"])
    assert.notEqual(translate(locale, message), message);
});

test("Stop during a Claude reply drops the action", async () => {
  let release;
  const { bot, log } = client(
    async () => {
      await new Promise((resolve) => (release = resolve));
      return stream(start, ...call(0), ...stop("tool_use"));
    },
    { act: assert.fail },
  );
  const asked = bot.ask("Do it");
  while (!release) await new Promise((resolve) => setImmediate(resolve));
  bot.interrupt();
  release();
  await asked;
  assert.deepEqual([log.done, log.errors], [[], []]);
});

test("the Claude list has only models that see and accept low effort", async () => {
  const model = (id, sees = true, low = true) => ({
    id,
    capabilities: {
      image_input: { supported: sees },
      effort: { supported: low, low: { supported: low } },
    },
  });
  const models = await anthropicModels(
    "sk-ant-synthetic",
    async (url, init) => {
      assert.equal(new URL(url).host, "api.anthropic.com");
      assert.equal(init.redirect, "error");
      assert.equal(init.headers["x-api-key"], "sk-ant-synthetic");
      return Response.json({
        data: [
          model("claude-opus-5-6"),
          model("claude-haiku-5-5"),
          model("claude-blind", false),
          model("claude-older", true, false),
          { id: "claude-unknown" },
          null,
        ],
      });
    },
  );
  assert.deepEqual(models, [
    { id: "claude-haiku-5-5" },
    { id: "claude-opus-5-6" },
  ]);
  assert.deepEqual(await anthropicModels("", assert.fail), []);
  await assert.rejects(
    anthropicModels(
      "sk-ant-synthetic",
      async () => new Response("", { status: 500 }),
    ),
    /Anthropic model list unavailable/,
  );
});

test("an Anthropic key is checked, saved and kept to its own service", async () => {
  await checkKey(
    "anthropic",
    "claude-haiku-5-5",
    "sk-ant-x",
    async (url, init) => {
      assert.equal(url, "https://api.anthropic.com/v1/models/claude-haiku-5-5");
      assert.equal(init.headers["x-api-key"], "sk-ant-x");
      assert.equal(init.headers["anthropic-version"], "2026-10-21");
      assert.equal(init.headers.Authorization, undefined);
      return new Response("{}");
    },
  );
  const storage = {
    isEncryptionAvailable: () => true,
    encryptString: (s) => Buffer.from("locked:" + s),
    decryptString: (b) => b.toString().slice(7),
  };
  const save = (provider, key) =>
    saveConfig(
      {},
      { provider, model: "claude-haiku-5-5", preferences: "", key },
      storage,
      {},
    );
  const saved = save("anthropic", "sk-ant-x");
  assert(!JSON.stringify(saved).includes("sk-ant-x"));
  assert.equal(readKey("anthropic", saved, storage, {}), "sk-ant-x");
  assert.equal(availableKey(saved, {}), "anthropic");
  // Another key that's already there keeps its place.
  assert.equal(availableKey(saved, { OPENAI_API_KEY: "x" }), "api");
  for (const id of [
    "openai",
    "openrouter",
    "vercel",
    "deepseek",
    "trustedrouter",
  ])
    assert.throws(() => save(id, "sk-ant-x"), /Choose Anthropic/);
  assert.throws(
    () => save("anthropic", "sk-proj-x"),
    /Use an Anthropic API key/,
  );
});
