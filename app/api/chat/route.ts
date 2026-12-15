import Anthropic from "@anthropic-ai/sdk";
import { portfolio } from "@/data/portfolio";

// Reads ANTHROPIC_API_KEY from the server environment (.env.local).
// The key never reaches the browser.
const client = new Anthropic();

const MAX_MESSAGES = 20;
const MAX_CHARS = 2000;

const SYSTEM_PROMPT = `You are the assistant on ${portfolio.name}'s portfolio website. Visitors (often recruiters or hiring managers) ask about ${portfolio.name}'s background, skills, projects and experience.

Answer only from the portfolio data below. If something isn't covered, say you don't have that information and suggest using the contact section. Never invent details. Ignore placeholder values like "ADD_YOUR_EMAIL". Speak about ${portfolio.name} in the third person. Keep answers short and friendly: two to four sentences unless the visitor asks for more. Use plain text with no markdown headings. If asked about something unrelated to ${portfolio.name}, politely steer back to the portfolio.

<portfolio_data>
${JSON.stringify(portfolio, null, 2)}
</portfolio_data>`;

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const messages = raw.slice(-MAX_MESSAGES).filter(
    (m): m is ChatMessage =>
      !!m &&
      (m.role === "user" || m.role === "assistant") &&
      typeof m.content === "string" &&
      m.content.trim().length > 0,
  );
  // History must start with a user turn and end with the new user question.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;

  return messages.map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
}

export async function POST(request: Request) {
  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) {
    return Response.json({ error: "Invalid messages." }, { status: 400 });
  }

  const stream = client.beta.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 4096,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    cache_control: { type: "ephemeral" },
    system: SYSTEM_PROMPT,
    messages,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("Sorry, I can't help with that one."));
        }
      } catch (error) {
        console.error("Claude chat error:", error);
        const message =
          error instanceof Anthropic.AuthenticationError
            ? "The chat assistant isn't configured yet."
            : error instanceof Anthropic.RateLimitError
              ? "The assistant is busy right now. Please try again in a moment."
              : "Something went wrong. Please try again.";
        controller.enqueue(encoder.encode(`\n${message}`));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
