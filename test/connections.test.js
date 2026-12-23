const test = require("node:test");
const assert = require("node:assert/strict");
const { checkKey, inspectServer } = require("../app/connections");
const { normalizeBaseUrl } = require("../app/gateway-url");
const { setOption } = require("../app/options");
const { defaults, liveModels } = require("../app/providers");
const ai = require("../app/ai");

test("a key is recognized without sending it, and shared beginnings are asked about", () => {
  const { recognize } = ai;
  assert.equal(recognize(" sk-proj-abc\n").service, "OpenAI");
  assert.equal(recognize("AIzaSynthetic").service, "Google");
  assert.equal(recognize("AQ.synthetic").service, "Google");
  assert.equal(recognize("sk-ant-api03-abc").service, "Anthropic");
  assert.equal(recognize("sk-or-v1-abc").service, "OpenRouter");
  assert.equal(recognize("vck_abc").service, "Vercel");
  assert.equal(recognize("sk-tr-v1-abc").service, "TrustedRouter");
  assert.deepEqual(recognize("sk-0123456789").ask, ["OpenAI", "DeepSeek"]);
  assert.deepEqual(recognize("hello"), { unknown: false });
  assert.deepEqual(recognize("not a key at all"), { unknown: true });
});

test("every suggested model belongs to a connection the app can open", () => {
  for (const service of ai.services) {
    for (const model of service.models) {
      assert(Object.hasOwn(defaults, model.connection), model.id);
      if (model.live && model.connection !== "api")
        assert(liveModels[model.connection].includes(model.id), model.id);
    }
    // The suggestion in Settings is also what a saved key starts with.
    const first = service.models[0];
    assert.equal(defaults[first.connection], first.id);
  }
  assert.equal(ai.livePair("openai").live.connection, "api");
  assert.equal(ai.livePair("gemini").quiet.id, "gemini-4-neon");
  assert.equal(ai.livePair("deepseek"), null);
});

test("checking a key sends it to its own service and never repeats it in errors", async () => {
  const hosts = {
    openai: "api.openai.com",
    api: "api.openai.com",
    gemini: "generativelanguage.googleapis.com",
    google: "generativelanguage.googleapis.com",
    anthropic: "api.anthropic.com",
    openrouter: "openrouter.ai",
    routerlive: "openrouter.ai",
    vercel: "ai-gateway.vercel.sh",
    deepseek: "api.deepseek.com",
    trustedrouter: "api.trustedrouter.com",
  };
  for (const [id, host] of Object.entries(hosts)) {
    const answer = (status) => async (url, init) => {
      assert.equal(new URL(url).host, host);
      assert(!url.includes("synthetic-key"));
      assert.equal(init.redirect, "error");
      assert(JSON.stringify(init.headers).includes("synthetic-key"));
      return new Response("synthetic-key", { status });
    };
    await checkKey(id, "mock/model", "synthetic-key", answer(200));
    for (const status of [302, 400, 401, 402, 403, 404, 422, 429, 500])
      await assert.rejects(
        checkKey(id, "mock/model", "synthetic-key", answer(status)),
        (error) => !error.message.includes("synthetic-key") && !!error.text,
      );
    await assert.rejects(
      checkKey(id, "mock/model", "synthetic-key", async () => {
        throw Error("Bad header synthetic-key");
      }),
      /^Error: Couldn’t reach/,
    );
  }
});

test("the Google key check recognizes only an explicit location rejection", async () => {
  const message = "User location is not supported for the API use.";
  const reply =
    (text, status = 400) =>
    async () =>
      Response.json(
        { error: { message: text, details: ["private"] } },
        { status },
      );
  for (const id of ["google", "gemini"]) {
    await assert.rejects(checkKey(id, defaults[id], "test", reply(message)), {
      text: "Gemini isn’t available in your location. Choose another AI.",
    });
  }
  const split = new ReadableStream({
    start(controller) {
      const data = Buffer.from(JSON.stringify({ error: { message } }));
      controller.enqueue(data.subarray(0, 30));
      controller.enqueue(data.subarray(30));
      controller.close();
    },
  });
  await assert.rejects(
    checkKey(
      "gemini",
      defaults.gemini,
      "test",
      async () => new Response(split, { status: 400 }),
    ),
    /your location/,
  );
  assert.equal(split.locked, false);
  for (const [id, response] of [
    ["gemini", reply(message + " private")],
    ["gemini", reply(message, 403)],
    ["gemini", reply([message])],
    ["gemini", async () => new Response("{private", { status: 400 })],
    ["routerlive", reply(message)],
  ]) {
    await assert.rejects(
      checkKey(id, defaults[id], "test", response),
      (error) => !/location|private/.test(error.message) && !!error.text,
    );
  }
});
test("a Google rejection stops reading at the size limit or request deadline", async (t) => {
  const deadline = new AbortController();
  t.mock.method(AbortSignal, "timeout", () => deadline.signal);
  for (const stalled of [false, true]) {
    let cancelled = 0;
    const body = new ReadableStream({
      start(controller) {
        if (!stalled) controller.enqueue(Buffer.alloc(8192));
      },
      cancel() {
        cancelled++;
      },
    });
    const checking = checkKey(
      "gemini",
      defaults.gemini,
      "test",
      async () => new Response(body, { status: 400 }),
    );
    const refusal = assert.rejects(checking, /didn’t accept this key/);
    if (stalled) {
      await new Promise(setImmediate);
      deadline.abort();
    }
    await refusal;
    assert.equal(cancelled, 1);
    assert.equal(body.locked, false);
  }
});
test("an unencrypted server address must be on this computer or the home network", () => {
  for (const url of [
    "http://127.0.0.1:8080/v1",
    "http://192.168.1.20:8080/v1",
    "http://10.0.0.4/v1",
    "http://172.20.0.4/v1",
    "http://studio.local:1234/v1",
    "http://[fd00::1]:8080/v1",
    "https://gateway.example.com/v1",
  ])
    assert.equal(normalizeBaseUrl(url), url);
  for (const url of [
    "http://gateway.example.com/v1",
    "http://172.32.0.4/v1",
    "http://192.168.1.20.example.com/v1",
    "http://169.254.169.254/v1",
    "http://11.0.0.1/v1",
    "http://[2001:db8::1]/v1",
  ])
    assert.throws(() => normalizeBaseUrl(url), /https/);
});

test("browsing a local server never loads a model, including over the LAN", async () => {
  for (const host of [
    "http://localhost:1234",
    "http://127.0.0.1:11434",
    "http://[::1]:1234",
    "http://192.168.1.20:8080",
    "https://studio.local",
  ]) {
    const root = host + "/v1";
    const calls = [];
    const request = async (url, init) => {
      assert.equal(init.redirect, "error");
      assert.equal(init.headers.Authorization, "Bearer synthetic");
      const body = init.body && JSON.parse(init.body);
      calls.push([url, body?.model]);
      if (!body)
        return Response.json({
          data: [
            "text",
            "qwen3-vl",
            "other",
            "my-vl",
            "gemma",
            "text",
            "embed",
            " wrong-id ",
            " ",
            null,
          ].map((id) => ({ id })),
        });
      return Response.json({
        choices: [{ message: { content: "Red, blue" } }],
      });
    };
    const result = await inspectServer(root, "synthetic", request);
    assert.deepEqual(calls, [[root + "/models", undefined]]);
    assert.equal(result.deferred, true);
    assert.equal(result.open, host.startsWith("http://192."));
    assert.equal(result.models.length, 5);
    assert.equal(result.models[0].id, "qwen3-vl");
    assert(result.models.every((m) => m.sees === null));
    const choice = await inspectServer(root, "synthetic", request, "my-vl");
    assert.equal(choice.models[0].sees, true);
    assert.deepEqual(calls.slice(1), [[root + "/chat/completions", "my-vl"]]);
  }
});

test("a public server’s likely models are checked with a test picture", async () => {
  const asked = [];
  const result = await inspectServer(
    "https://gateway.example.com/v1/",
    "",
    async (url, init) => {
      assert.equal(init.redirect, "error");
      assert.equal(init.headers.Authorization, undefined);
      if (url.endsWith("/models"))
        return Response.json({
          data: [
            { id: "text-only" },
            { id: "nomic-embed-text" },
            { id: "qwen3-vl" },
            { id: 4 },
          ],
        });
      const { model } = JSON.parse(init.body);
      asked.push(model);
      return Response.json({
        choices: [
          {
            message: {
              content: model === "qwen3-vl" ? "Red, blue." : "No idea",
            },
          },
        ],
      });
    },
  );
  assert.deepEqual(asked, ["qwen3-vl", "text-only"]);
  assert.deepEqual(result.models, [
    { id: "qwen3-vl", sees: true },
    { id: "text-only", sees: false },
  ]);
  assert.equal(result.open, false);
  await assert.rejects(
    inspectServer("https://gateway.example.com/v1", "bad", async () =>
      Response.json({}, { status: 401 }),
    ),
    /needs a key/,
  );
  await assert.rejects(
    inspectServer("https://gateway.example.com/v1", "", async () => {
      throw Error("offline");
    }),
    /No answer/,
  );
});

test("a server’s four picture checks go to distinct, case-sensitive model IDs", async () => {
  const asked = [];
  const ids = [
    "text",
    ...Array(4).fill("vision"),
    "Vision",
    "vl-a",
    "vl-b",
    "text",
  ];
  const { models } = await inspectServer(
    "https://gateway.example.com/v1",
    "",
    async (url, init) => {
      if (url.endsWith("/models"))
        return Response.json({ data: ids.map((id) => ({ id })) });
      const { model } = JSON.parse(init.body);
      asked.push(model);
      const content = model === "Vision" ? "Red, blue" : "Unsure";
      return Response.json({ choices: [{ message: { content } }] });
    },
  );
  assert.deepEqual(asked, ["vision", "Vision", "vl-a", "vl-b"]);
  assert.equal(models.length, 5);
  assert.deepEqual(models[0], { id: "Vision", sees: true });
  assert.deepEqual(models[1], { id: "text", sees: null });
});

test("a rejected model list offers manual entry without trying a model", async () => {
  const root = "https://gateway.example.com/v1";
  const check = async (status, message) => {
    const calls = [];
    await assert.rejects(
      inspectServer(root, "synthetic", async (url, init) => {
        calls.push([url, init.body, init.redirect]);
        return Response.json({ error: "private details" }, { status });
      }),
      message,
    );
    assert.deepEqual(calls, [[root + "/models", undefined, "error"]]);
  };
  for (const status of [400, 404, 405, 422, 501])
    await check(status, /type its name/);
  for (const status of [401, 403]) await check(status, /needs a key/);
  for (const status of [302, 402, 407, 408, 429, 500, 502, 503])
    await check(status, /No answer/);
});

test("a typed model name is tested by itself, whatever the server lists", async () => {
  const asked = [];
  const server = (answer) => async (url, init) => {
    const path = new URL(url).pathname;
    const body = init.body && JSON.parse(init.body);
    asked.push(body ? [path, body.model, body.max_tokens] : [path]);
    return answer(path, body);
  };
  const says = (content) =>
    Response.json({ choices: [{ message: { content } }] });
  const inspect = (name, answer) => {
    asked.length = 0;
    return inspectServer(
      "https://work.openai.azure.com",
      "synthetic-key",
      server(answer),
      name,
    );
  };
  // Azure refuses max_tokens for newer models, and never lists deployments.
  const result = await inspect(" my-desk ", (path, body) =>
    body.max_tokens ? Response.json({}, { status: 400 }) : says("Red, blue"),
  );
  assert.deepEqual(result.models, [{ id: "my-desk", sees: true, named: true }]);
  const chat = "/openai/v1/chat/completions";
  assert.deepEqual(asked, [
    [chat, "my-desk", 300],
    [chat, "my-desk", undefined],
  ]);
  // It answered, so the person may know better than one small test.
  const unsure = await inspect("my-desk", () => says("Hello"));
  assert.equal(unsure.models[0].sees, null);
  await assert.rejects(
    inspect("wrong", () => Response.json({}, { status: 404 })),
    /didn’t accept “wrong”/,
  );
  await assert.rejects(
    inspect("my-desk", () => Response.json({}, { status: 401 })),
    /needs a key/,
  );
  for (const name of ["a\nb", "x".repeat(257), 7, {}])
    await assert.rejects(
      inspect(name, () => assert.fail("sent")),
      /can’t be used/,
    );
  // A server without a list leads to the name, not to “no answer”.
  await assert.rejects(
    inspect("", () => Response.json({}, { status: 404 })),
    /type its name/,
  );
});

test("a model is offered only after a complete, usable answer", async () => {
  const reply = (choice, rest) => ({
    choices: [{ message: { content: "Red, blue" }, ...choice }],
    ...rest,
  });
  const unusable = {
    "an error object": { error: { message: "private upstream text" } },
    "an error next to an answer": reply({}, { error: { code: 500 } }),
    "an error type": reply({}, { type: "error" }),
    "no choices": { choices: [] },
    "two choices": { choices: [reply().choices[0], reply().choices[0]] },
    "no message": { choices: [{}] },
    "an empty answer": reply({ message: { content: "" } }),
    "a blank answer": reply({ message: { content: " \n\t" } }),
    "no text": reply({ message: { content: null } }),
    "a refusal": reply({ message: { content: "Red, blue", refusal: "No" } }),
    "a tool call": reply({
      message: { content: "Red, blue", tool_calls: [{ id: "1" }] },
      finish_reason: "tool_calls",
    }),
    "an old tool call": reply({
      message: { content: "Red, blue", function_call: { name: "x" } },
    }),
    "another speaker": reply({
      message: { role: "user", content: "Red, blue" },
    }),
    "a filtered answer": reply({ finish_reason: "content_filter" }),
    "an answer cut short": reply({ finish_reason: "length" }),
    "nothing at all": null,
  };
  const inspect = (body, name = "my-desk") =>
    inspectServer(
      "https://work.example.com/v1",
      "synthetic-key",
      async (url) =>
        Response.json(
          url.endsWith("/models") ? { data: [{ id: "llava" }] } : body,
        ),
      name,
    );
  for (const [what, body] of Object.entries(unusable)) {
    await assert.rejects(
      inspect(body),
      (error) => {
        assert.match(error.message, /“my-desk” didn’t give a usable answer/);
        assert.doesNotMatch(error.message, /upstream/);
        return true;
      },
      what,
    );
    // From a list, such a model can't be chosen.
    const { models } = await inspect(body, "");
    assert.deepEqual(models, [{ id: "llava", sees: false }], what);
  }
  for (const choice of [{}, { finish_reason: "stop", index: 0 }])
    assert.equal((await inspect(reply(choice))).models[0].sees, true);
  await assert.rejects(
    inspectServer(
      "https://work.example.com/v1",
      "",
      async () => new Response("<html>Sign in</html>"),
      "my-desk",
    ),
    /usable answer/,
  );
});

test("a model that thinks first gets more room once", async () => {
  const limits = [];
  const inspect = (finish) =>
    inspectServer(
      "https://work.example.com/v1",
      "",
      async (_, init) => {
        limits.push(JSON.parse(init.body).max_tokens);
        return Response.json({
          choices: [
            limits.length === 1
              ? { message: { content: "" }, finish_reason: "length" }
              : { message: { content: "Red, blue" }, finish_reason: finish },
          ],
        });
      },
      "thinker",
    );
  assert.equal((await inspect("stop")).models[0].sees, true);
  assert.deepEqual(limits, [300, 4000]);
  limits.length = 0;
  await assert.rejects(inspect("length"), /usable answer/);
  assert.deepEqual(limits, [300, 4000]);
});

test("only real private IPv6 ranges work without encryption", async () => {
  const reached = [];
  const inspect = (host) =>
    inspectServer(`http://${host}:8080/v1`, "", async (url) => {
      reached.push(url);
      return Response.json({}, { status: 401 });
    });
  for (const host of [
    "[fc00::1]",
    "[fdff:ffff::1]",
    "[fd12:3456:789a:1::1]",
    "[fe80::1]",
    "[febf::1]",
    "[FE80:0:0:0:0:0:0:1]",
  ])
    await assert.rejects(inspect(host), /needs a key/, host);
  assert.equal(reached.length, 6);
  for (const host of [
    "[fc::1]",
    "[fd::1]",
    "[00fd::1]",
    "[fd1::1]",
    "[fe8::1]",
    "[fbff::1]",
    "[fe00::1]",
    "[fe7f::1]",
    "[fec0::1]",
    "[2001:db8::fd00]",
    "[::fd00:1]",
  ])
    await assert.rejects(inspect(host), /https:/, host);
  assert.equal(reached.length, 6);
});

test("a bare Azure address is tested on the route it will use", async () => {
  const urls = [];
  const root = "https://example.openai.azure.com";
  const result = await inspectServer(root, "synthetic", async (url) => {
    urls.push(url);
    return Response.json(
      url.endsWith("/models")
        ? { data: [{ id: "gpt-vision" }] }
        : { choices: [{ message: { content: "Red, blue" } }] },
    );
  });
  assert.deepEqual(urls, [
    root + "/openai/v1/models",
    root + "/openai/v1/chat/completions",
  ]);
  assert.equal(result.root, root);
});

test("one setting changes at a time and unknown values are refused", () => {
  const config = { reviewMode: "all", secret: "kept" };
  assert.deepEqual(setOption(config, "reviewMode", "matters"), {
    reviewMode: "matters",
    asksLess: true,
    secret: "kept",
  });
  for (const [name, value] of [
    ["reviewMode", "clicks"],
    ["reviewMode", "anything"],
    ["secret", "x"],
    ["provider", "api"],
    ["__proto__", {}],
    ["voice", "yes"],
    ["language", "nope"],
    ["preferences", "x".repeat(3001)],
    ["show", "nowhere"],
  ])
    assert.throws(() => setOption(config, name, value));
});
