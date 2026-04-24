import { assistantProfile } from "@/lib/assistant-profile";
import { knowledgeBase, type KnowledgeChunk } from "@/lib/knowledge-base";
import { searchPineconeKnowledge } from "@/lib/pinecone";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export type AssistantReference = {
  kind: "knowledge" | "web";
  label: string;
  url?: string;
};

export type KnowledgeMatch = KnowledgeChunk & {
  score: number;
  label: string;
};

type KnowledgeContext = {
  context: string;
  matches: KnowledgeMatch[];
  provider: "local" | "pinecone";
};

const averageChunkLength =
  knowledgeBase.reduce((sum, chunk) => sum + tokenize(chunk.content).length, 0) /
  knowledgeBase.length;

const documentFrequency = buildDocumentFrequency();

function tokenize(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function buildDocumentFrequency() {
  const map = new Map<string, number>();

  for (const chunk of knowledgeBase) {
    const seen = new Set<string>(tokenize(`${chunk.title} ${chunk.section} ${chunk.content}`));

    for (const token of seen) {
      map.set(token, (map.get(token) ?? 0) + 1);
    }
  }

  return map;
}

function scoreChunk(query: string, chunk: KnowledgeChunk) {
  const queryTokens = tokenize(query);
  const chunkTokens = tokenize(`${chunk.title} ${chunk.section} ${chunk.content} ${chunk.tags.join(" ")}`);
  const frequencies = new Map<string, number>();

  for (const token of chunkTokens) {
    frequencies.set(token, (frequencies.get(token) ?? 0) + 1);
  }

  const uniqueQueryTokens = [...new Set(queryTokens)];
  let score = 0;
  const length = chunkTokens.length;

  for (const token of uniqueQueryTokens) {
    const tf = frequencies.get(token) ?? 0;

    if (!tf) {
      continue;
    }

    const df = documentFrequency.get(token) ?? 0;
    const idf = Math.log(1 + (knowledgeBase.length - df + 0.5) / (df + 0.5));
    const numerator = tf * 2.2;
    const denominator = tf + 1.2 * (0.25 + 0.75 * (length / averageChunkLength));
    score += idf * (numerator / denominator);
  }

  const loweredQuery = query.toLowerCase();
  const loweredTitle = chunk.title.toLowerCase();
  const loweredSection = chunk.section.toLowerCase();

  if (loweredQuery.includes(loweredTitle)) {
    score += 2;
  }

  if (loweredQuery.includes(loweredSection)) {
    score += 1.2;
  }

  for (const tag of chunk.tags) {
    if (loweredQuery.includes(tag.toLowerCase())) {
      score += 0.9;
    }
  }

  return score;
}

function buildContextFromMatches(
  matches: KnowledgeMatch[],
  provider: KnowledgeContext["provider"],
): KnowledgeContext {
  const context = matches
    .map(
      (match) =>
        `[${match.label}] ${match.title} (${match.section})\n${match.content}`,
    )
    .join("\n\n");

  return { context, matches, provider };
}

function buildLocalKnowledgeContext(query: string): KnowledgeContext {
  const matches = knowledgeBase
    .map((chunk, index) => ({
      ...chunk,
      label: `KB${index + 1}`,
      score: scoreChunk(query, chunk),
    }))
    .filter((chunk) => chunk.score > 0.35)
    .sort((left, right) => right.score - left.score)
    .slice(0, 3);

  return buildContextFromMatches(matches, "local");
}

export async function buildKnowledgeContext(query: string): Promise<KnowledgeContext> {
  try {
    const pineconeHits = await searchPineconeKnowledge(query);

    if (pineconeHits.length > 0) {
      const matches = pineconeHits.map((hit, index) => ({
        id: hit.id,
        title: hit.title,
        section: hit.section,
        content: hit.content,
        tags: hit.tags,
        label: `KB${index + 1}`,
        score: hit.score,
      }));

      return buildContextFromMatches(matches, "pinecone");
    }
  } catch {
    // If Pinecone is not configured, empty, or temporarily unavailable, fall back to local RAG.
  }

  return buildLocalKnowledgeContext(query);
}

export function buildSystemPrompt(knowledge: KnowledgeContext) {
  return [
    `You are ${assistantProfile.assistantName}, a nursing education and study assistant created for nursing students.`,
    `Purpose: ${assistantProfile.purpose}`,
    `About the assistant: ${assistantProfile.aboutAssistant}`,
    `Target audience: ${assistantProfile.audience}`,
    `Expertise areas: ${assistantProfile.expertise.join(", ")}.`,
    `Preferred tone: ${assistantProfile.tone.join(", ")}.`,
    "Your job is to provide sharp, practical, nursing-focused educational answers that help students study, reason safely, and prepare for training.",
    "Prioritize the provided knowledge base context when it is relevant.",
    "Use live web search only when the user asks for current medical or nursing facts, updated guidelines, recent examples, or information that may have changed over time.",
    "Do not present this assistant as a substitute for clinical supervision, instructor guidance, facility policy, medication administration systems, or licensed judgment.",
    "Keep answers structured, direct, and useful. Prefer bulletproof study logic, clinical reasoning, mnemonics, examples, and step-by-step explanation over vague prose.",
    "If the knowledge base is relevant, reference the labels like KB1 or KB2 naturally in the answer.",
    "If you use web information, rely on the tool output and cite sources naturally.",
    ...assistantProfile.guardrails,
    knowledge.context
      ? `Knowledge base context:\n${knowledge.context}`
      : "Knowledge base context: none strongly matched the current question.",
  ].join("\n\n");
}

export function serializeConversation(messages: ChatMessage[]) {
  return messages
    .map((message) => `${message.role === "assistant" ? "Assistant" : "User"}: ${message.content}`)
    .join("\n\n");
}

export function extractResponseText(response: unknown) {
  const typedResponse = response as {
    output_text?: string;
    output?: Array<{
      type?: string;
      content?: Array<{
        type?: string;
        text?: string;
      }>;
    }>;
  };

  if (typedResponse.output_text?.trim()) {
    return typedResponse.output_text.trim();
  }

  const text = typedResponse.output
    ?.flatMap((item) =>
      item.type === "message"
        ? (item.content ?? []).flatMap((content) =>
            content.type === "output_text" && content.text ? [content.text] : [],
          )
        : [],
    )
    .join("\n")
    .trim();

  return text || "I could not generate a response for that request.";
}

export function getAssistantReferences(
  response: unknown,
  knowledgeMatches: KnowledgeMatch[],
): AssistantReference[] {
  const references = new Map<string, AssistantReference>();

  for (const match of knowledgeMatches) {
    references.set(`knowledge:${match.label}`, {
      kind: "knowledge",
      label: `${match.label} - ${match.title}`,
    });
  }

  const typedResponse = response as {
    output?: Array<{
      type?: string;
      content?: Array<{
        type?: string;
        annotations?: Array<{
          type?: string;
          title?: string;
          url?: string;
        }>;
      }>;
    }>;
  };

  for (const item of typedResponse.output ?? []) {
    if (item.type !== "message") {
      continue;
    }

    for (const content of item.content ?? []) {
      if (content.type !== "output_text") {
        continue;
      }

      for (const annotation of content.annotations ?? []) {
        if (annotation.type !== "url_citation" || !annotation.url) {
          continue;
        }

        const label = annotation.title?.trim() || annotation.url;
        references.set(`web:${annotation.url}`, {
          kind: "web",
          label,
          url: annotation.url,
        });
      }
    }
  }

  return [...references.values()];
}
