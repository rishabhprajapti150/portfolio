import dns from "node:dns";
import { NextResponse } from "next/server";
import { AI_SYSTEM_PROMPT } from "@/lib/ai-profile";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

// Some networks hang on IPv6; prefer IPv4 for outgoing requests.
dns.setDefaultResultOrder("ipv4first");

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY = 8;
const PER_VISITOR_LIMIT = Number(process.env.AI_LIMIT_PER_VISITOR ?? 15); // per hour
const DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT ?? 300); // whole site, per day

const BUSY_REPLY =
  "My AI is taking a short break right now. Please message Rishabh directly on WhatsApp (+91 9137146412) or email rishabhprajapti150@gmail.com.";

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: BUSY_REPLY, fallback: true }, { status: 503 });
  }

  const ip = getClientIp(req);
  const perVisitor = rateLimit(`chat:${ip}`, PER_VISITOR_LIMIT, 60 * 60 * 1000);
  const daily = rateLimit("chat:global", DAILY_LIMIT, 24 * 60 * 60 * 1000);
  if (!perVisitor.ok || !daily.ok) {
    return NextResponse.json(
      {
        reply:
          "You've asked a lot of questions! To keep this free, there's a small limit. Please contact Rishabh on WhatsApp (+91 9137146412) for anything else.",
        fallback: true,
      },
      { status: 429 }
    );
  }

  let messages: ChatMessage[] = [];
  try {
    const body = await req.json();
    messages = Array.isArray(body?.messages) ? body.messages : [];
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  const cleaned = messages
    .filter(
      (m): m is ChatMessage =>
        (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string"
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({ ...m, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }));

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== "user") {
    return NextResponse.json({ reply: "Please type a question." }, { status: 400 });
  }

  // Main model first, then a lighter backup model if Google is busy.
  const models = [
    process.env.GEMINI_MODEL || "gemini-flash-latest",
    process.env.GEMINI_FALLBACK_MODEL || "gemini-flash-lite-latest",
  ];
  const contents = cleaned.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  try {
    for (const model of models) {
      // Try each model up to 2 times (Google's "busy" errors are usually short).
      for (let attempt = 1; attempt <= 2; attempt++) {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: AI_SYSTEM_PROMPT }] },
              contents,
              // No temperature/top_p here: newer Gemini models deprecate them.
            }),
            signal: AbortSignal.timeout(45000),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const reply: string =
            data?.candidates?.[0]?.content?.parts
              ?.filter((p: { thought?: boolean }) => !p.thought)
              .map((p: { text?: string }) => p.text ?? "")
              .join("")
              .trim() || "";
          if (reply) return NextResponse.json({ reply, fallback: false });
          break; // empty answer: try the next model
        }

        const errText = await res.text().catch(() => "");
        console.error(`Gemini error ${res.status} (${model}, attempt ${attempt})`, errText.slice(0, 300));

        // 503 = busy, 429 = rate limit, 500 = Google error -> wait and retry
        if ([429, 500, 503].includes(res.status) && attempt < 2) {
          await new Promise((r) => setTimeout(r, 1500));
          continue;
        }
        break; // other errors (or retry used up): move to the next model
      }
    }
    return NextResponse.json({ reply: BUSY_REPLY, fallback: true }, { status: 503 });
  } catch (err) {
    console.error("Gemini request failed", err);
    return NextResponse.json({ reply: BUSY_REPLY, fallback: true }, { status: 502 });
  }
}
