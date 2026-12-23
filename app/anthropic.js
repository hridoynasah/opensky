const { WhisperGateway } = require("./vercel");
const { events, IncompleteResponseError } = require("./chat-stream");
const { validModel } = require("./providers");
const { desktopTool } = require("./zoom");

const base = "https://api.anthropic.com/v1";
const version = "2026-10-21";
const credentials = (key) => ({
  "x-api-key": key,
  "anthropic-version": version,
});

// Offer only models that can see and that accept the effort sent below.
async function anthropicModels(key, request = fetch) {
  if (!key) return [];
  const response = await request(base + "/models?limit=1000", {
    headers: credentials(key),
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("Anthropic model list unavailable.");
  const data = (await response.json())?.data;
  if (!Array.isArray(data)) throw Error("Anthropic model list unavailable.");
  return data
    .filter(
      (m) =>
        validModel("anthropic", m?.id) &&
        m.capabilities?.image_input?.supported === true &&
        m.capabilities.effort?.low?.supported === true,
    )
    .map(({ id }) => ({ id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

function picture(url) {
  const [, type, data] =
    /^data:(image\/(?:jpeg|png));base64,(.+)$/.exec(url) ?? [];
  if (!data) throw Error("Missing screen image.");
  return { type: "image", source: { type: "base64", media_type: type, data } };
}
function blocks({ role, content, output, tool_call_id }) {
  if (role === "tool")
    return [{ type: "tool_result", tool_use_id: tool_call_id, content }];
  if (output) return output;
  if (typeof content === "string") return [{ type: "text", text: content }];
  return content.map((part) =>
    part.type === "image_url"
      ? picture(part.image_url.url)
      : { type: "text", text: part.text },
  );
}
// The Messages API keeps instructions apart. A tool's result and the screen
// after it belong to one turn, with the result first.
function conversation(messages) {
  const turns = [];
  for (const message of messages) {
    if (message.role === "system") continue;
    const role = message.role === "assistant" ? "assistant" : "user";
    const content = blocks(message);
    const last = turns.at(-1);
    if (last?.role === role) last.content.push(...content);
    else turns.push({ role, content: [...content] });
  }
  return turns;
}

function invalid() {
  throw Error("The model sent an invalid response.");
}
async function readClaude(response, signal, onText) {
  const parts = [];
  let open, reason;
  for await (const event of events(response.body, signal)) {
    const { type, index, delta } = event ?? {};
    if (type === "error") throw Error("The model stream failed.");
    if (type === "content_block_start") {
      const block = event.content_block;
      if (open || reason || index !== parts.length || !block) invalid();
      open = { type: block.type, text: "", json: "" };
      if (block.type === "text") open.text = block.text ?? "";
      else if (block.type === "tool_use") {
        open.id = block.id;
        open.name = block.name;
      } else if (!["thinking", "redacted_thinking"].includes(block.type))
        throw Error("Unsupported tool request.");
      parts.push(open);
    } else if (type === "content_block_delta") {
      if (!open || index !== parts.length - 1) invalid();
      if (delta?.type === "text_delta" && open.type === "text") {
        if (typeof delta.text !== "string") invalid();
        open.text += delta.text;
        onText?.(textOf(parts));
      } else if (
        delta?.type === "input_json_delta" &&
        open.type === "tool_use"
      ) {
        if (typeof delta.partial_json !== "string") invalid();
        open.json += delta.partial_json;
      }
    } else if (type === "content_block_stop") {
      if (!open || index !== parts.length - 1) invalid();
      open = undefined;
    } else if (type === "message_delta") {
      reason = delta?.stop_reason ?? reason;
    } else if (type === "message_stop") {
      return finished(parts, open, reason);
    }
  }
  // The stream ended early. Never act on part of a reply.
  throw new IncompleteResponseError("The model response ended early.");
}
const textOf = (parts) => parts.map(({ text }) => text).join("");

// Only a reply that says why it stopped, and matches that, can act or answer.
function finished(parts, open, reason) {
  if (reason === "refusal")
    throw Error("Claude declined this request. Try asking in another way.");
  const calls = parts.filter(({ type }) => type === "tool_use");
  if (open || reason !== (calls.length ? "tool_use" : "end_turn")) invalid();
  // Thinking isn't sent back. It's only valid with the exact conversation
  // before it, and earlier pictures of the screen are left out of the next one.
  const output = parts.flatMap(({ type, text, id, name, json }) => {
    if (type === "text") return text.trim() ? { type, text } : [];
    if (type !== "tool_use") return [];
    let input;
    try {
      input = JSON.parse(json || "{}");
    } catch {
      // JSON parse errors can include private text from the model.
      invalid();
    }
    return { type, id, name, input };
  });
  return {
    role: "assistant",
    content: textOf(parts) || null,
    output,
    ...(calls.length
      ? {
          tool_calls: calls.map(({ id, name, json }) => ({
            id,
            type: "function",
            function: { name, arguments: json || "{}" },
          })),
        }
      : {}),
  };
}

class Anthropic extends WhisperGateway {
  static label = "Anthropic";
  static endpoint = base + "/messages";
  credentials() {
    return credentials(this.key);
  }
  payload(messages, dialogue) {
    const { name, description, parameters } = desktopTool(this);
    return {
      model: this.model,
      max_tokens: 16000,
      stream: true,
      output_config: { effort: "low" },
      system: messages.find(({ role }) => role === "system")?.content,
      messages: conversation(messages),
      ...(dialogue
        ? {}
        : {
            tools: [{ name, description, input_schema: parameters }],
            // One set of steps at a time, each from a fresh look at the screen.
            tool_choice: { type: "auto", disable_parallel_tool_use: true },
          }),
    };
  }
  read(response, signal, onText) {
    return readClaude(response, signal, onText);
  }
}
module.exports = { Anthropic, anthropicModels };
