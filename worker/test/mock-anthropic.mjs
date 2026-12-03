// A tiny stand-in for the Anthropic Messages API, for local tests only (no real calls, no cost).
// Logs every request body to MOCK_LOG so tests can assert what the Worker sent.
import http from "node:http";
import { appendFileSync } from "node:fs";

const PORT = Number(process.env.MOCK_PORT ?? 41070);
const LOG = process.env.MOCK_LOG ?? "mock-requests.jsonl";
let n = 0;

const usage = { input_tokens: 120, output_tokens: 40, cache_creation_input_tokens: 0, cache_read_input_tokens: 3000 };
const msg = (content, stop_reason) => ({
  id: `msg_mock_${++n}`, type: "message", role: "assistant", model: "claude-haiku-5-5",
  content, stop_reason, stop_sequence: null, usage,
});
const toolUse = (name, input) => msg([{ type: "tool_use", id: `toolu_${n}`, name, input }], "tool_use");
const text = (t) => msg([{ type: "text", text: t }], "end_turn");

http.createServer((req, res) => {
  let raw = "";
  req.on("data", c => (raw += c));
  req.on("end", () => {
    const body = JSON.parse(raw || "{}");
    if (!Array.isArray(body.messages)) { res.writeHead(200); res.end("mock ok"); return; } // health checks
    appendFileSync(LOG, JSON.stringify(body) + "\n");
    const last = body.messages.at(-1);
    const lastText = typeof last.content === "string" ? last.content : "";
    const hasToolResult = Array.isArray(last.content) && last.content.some(b => b.type === "tool_result");
    const systemText = (body.system ?? []).map(b => b.text).join("\n");
    let out;
    if (systemText.includes("<facts>")) {
      out = text(systemText.includes("Casino Management System") ? "Yes — Samm has built AI agents with approvals; see the AI Operating System case study." : "missing facts");
    } else if (hasToolResult) {
      const r = JSON.parse(last.content[0].content);
      out = text(r.slots ? `I have ${r.slots.join(", ")}. Which suits you?` : r.ref ? `You're booked! Ref ${r.ref}.` : "Thanks, the owner will be in touch.");
    } else if (/inspection|book|consult/i.test(lastText)) {
      out = toolUse("check_availability", { preference: "any" });
    } else if (/(am|pm)$/i.test(lastText)) {
      out = toolUse("book_slot", { slot: lastText, name: "Juan Dela Cruz", contact: "0412 345 678" });
    } else if (/appraisal|quote/i.test(lastText)) {
      out = toolUse("capture_lead", { name: "Juan Dela Cruz", contact: "juan@example.com", need: "Free appraisal" });
    } else {
      out = text("Our office is open Mon–Fri 9am–5:30pm.");
    }
    res.writeHead(200, { "content-type": "application/json", "request-id": `req_mock_${n}` });
    res.end(JSON.stringify(out));
  });
}).listen(PORT, "127.0.0.1", () => console.log(`mock anthropic on ${PORT}`));
