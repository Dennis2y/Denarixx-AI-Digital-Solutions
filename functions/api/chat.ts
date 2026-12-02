import { DENARIXX_SYSTEM_PROMPT } from "../../shared/denarixx-chat";

interface Env {
  GEMINI_API_KEY?: string;
}

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const GEMINI_MODEL = "gemini-2.5-flash";

const GEMINI_API_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function messagesToPrompt(messages: ChatMessage[]): string {
  const conversation = messages
    .map((message) => {
      const role = message.role === "assistant" ? "Assistant" : "User";
      return `${role}: ${message.content}`;
    })
    .join("\n\n");

  return `${DENARIXX_SYSTEM_PROMPT}\n\nConversation:\n${conversation}`;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    if (!context.env.GEMINI_API_KEY) {
      return jsonResponse({ error: "Chat service unavailable" }, 503);
    }

    let body: unknown;

    try {
      body = await context.request.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON request" }, 400);
    }

    const messages =
      typeof body === "object" &&
      body !== null &&
      "messages" in body &&
      Array.isArray((body as { messages?: unknown }).messages)
        ? (body as { messages: unknown[] }).messages
        : null;

    if (!messages || messages.length === 0 || messages.length > 30) {
      return jsonResponse({ error: "Invalid messages" }, 400);
    }

    const validated: ChatMessage[] = [];

    for (const message of messages) {
      if (
        typeof message !== "object" ||
        message === null ||
        !("role" in message) ||
        !("content" in message)
      ) {
        return jsonResponse({ error: "Invalid message format" }, 400);
      }

      const candidate = message as {
        role?: unknown;
        content?: unknown;
      };

      if (
        candidate.role !== "user" &&
        candidate.role !== "assistant"
      ) {
        return jsonResponse({ error: "Invalid message role" }, 400);
      }

      if (
        typeof candidate.content !== "string" ||
        candidate.content.trim().length === 0 ||
        candidate.content.length > 4000
      ) {
        return jsonResponse({ error: "Invalid message content" }, 400);
      }

      validated.push({
        role: candidate.role,
        content: candidate.content.trim(),
      });
    }

    const prompt = messagesToPrompt(validated);

    if (prompt.length > 12000) {
      return jsonResponse({ error: "Conversation too large" }, 413);
    }

    const response = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": context.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }),
    });

    const data: any = await response.json().catch(() => null);

    if (!response.ok) {
      console.error("Gemini upstream failure:", response.status);

      return jsonResponse(
        { error: "AI service temporarily unavailable" },
        502,
      );
    }

    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part?.text ?? "")
        .join("")
        .trim() || "Sorry, I could not generate a reply.";

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      start(controller) {
        const send = (payload: unknown) => {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(payload)}\n\n`),
          );
        };

        send({
          id: "denarixx-gemini",
          object: "chat.completion.chunk",
          created: Math.floor(Date.now() / 1000),
          model: GEMINI_MODEL,
          choices: [
            {
              index: 0,
              delta: { role: "assistant" },
              finish_reason: null,
            },
          ],
        });

        send({
          id: "denarixx-gemini",
          object: "chat.completion.chunk",
          created: Math.floor(Date.now() / 1000),
          model: GEMINI_MODEL,
          choices: [
            {
              index: 0,
              delta: { content: text },
              finish_reason: null,
            },
          ],
        });

        send({
          id: "denarixx-gemini",
          object: "chat.completion.chunk",
          created: Math.floor(Date.now() / 1000),
          model: GEMINI_MODEL,
          choices: [
            {
              index: 0,
              delta: {},
              finish_reason: "stop",
            },
          ],
        });

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Denarixx chat function error:", error);

    return jsonResponse(
      { error: "Chat service temporarily unavailable" },
      500,
    );
  }
};

export const onRequest: PagesFunction<Env> = async (context) => {
  if (context.request.method !== "POST") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: {
        Allow: "POST",
        "Cache-Control": "no-store",
      },
    });
  }

  return onRequestPost(context);
};
