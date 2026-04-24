import OpenAI from "openai";
import { NextResponse } from "next/server";

import {
  buildKnowledgeContext,
  buildSystemPrompt,
  extractResponseText,
  getAssistantReferences,
  serializeConversation,
  type ChatMessage,
} from "@/lib/chat";

export const runtime = "nodejs";

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const MODEL = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";
const MEDICAL_ALLOWED_DOMAINS = [
  "cdc.gov",
  "medlineplus.gov",
  "nih.gov",
  "ncbi.nlm.nih.gov",
  "pubmed.ncbi.nlm.nih.gov",
  "who.int",
  "ncsbn.org",
  "aacnnursing.org",
  "nursingworld.org",
  "ahrq.gov",
];

type ChatRequestBody = {
  messages?: ChatMessage[];
};

export async function POST(request: Request) {
  if (!client) {
    return NextResponse.json(
      {
        error:
          "Missing OPENAI_API_KEY. Add it to .env.local for local use and to Vercel environment variables for production.",
      },
      { status: 500 },
    );
  }

  let body: ChatRequestBody;

  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const latestUserMessage = [...messages].reverse().find((message) => message.role === "user");

  if (!latestUserMessage?.content?.trim()) {
    return NextResponse.json({ error: "A user message is required." }, { status: 400 });
  }

  const knowledge = await buildKnowledgeContext(latestUserMessage.content);
  const instructions = buildSystemPrompt(knowledge);
  const input = serializeConversation(messages);

  try {
    const response = await client.responses.create({
      model: MODEL,
      input,
      instructions,
      include: ["web_search_call.action.sources"],
      max_output_tokens: 900,
      tool_choice: "auto",
      tools: [
        {
          type: "web_search",
          filters: {
            allowed_domains: MEDICAL_ALLOWED_DOMAINS,
          },
          user_location: {
            type: "approximate",
            country: "US",
            timezone: "America/New_York",
          },
        },
      ],
    });

    const answer = extractResponseText(response);
    const references = getAssistantReferences(response, knowledge.matches);

    return NextResponse.json({
      answer,
      references,
      usedKnowledgeBase: knowledge.matches.length > 0,
      knowledgeProvider: knowledge.provider,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "The assistant could not complete the request.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
