import { Pinecone, type RecordMetadata } from "@pinecone-database/pinecone";

import { knowledgeBase, type KnowledgeChunk } from "./knowledge-base";

type PineconeRecordFields = RecordMetadata;

export type PineconeKnowledgeHit = {
  id: string;
  title: string;
  section: string;
  content: string;
  tags: string[];
  score: number;
};

const DEFAULT_NAMESPACE = "__default__";

function getPineconeConfig() {
  const apiKey = process.env.PINECONE_API_KEY;
  const indexName = process.env.PINECONE_INDEX_NAME;
  const indexHost = process.env.PINECONE_INDEX_HOST;
  const namespace = process.env.PINECONE_NAMESPACE ?? DEFAULT_NAMESPACE;
  const textField = process.env.PINECONE_TEXT_FIELD ?? "text";
  const topK = Number.parseInt(process.env.PINECONE_TOP_K ?? "3", 10);

  return {
    apiKey,
    indexHost,
    indexName,
    namespace,
    textField,
    topK: Number.isNaN(topK) ? 3 : topK,
  };
}

export function isPineconeConfigured() {
  const config = getPineconeConfig();
  return Boolean(config.apiKey && (config.indexHost || config.indexName));
}

function getPineconeIndex() {
  const config = getPineconeConfig();

  if (!config.apiKey || (!config.indexHost && !config.indexName)) {
    return null;
  }

  const client = new Pinecone({ apiKey: config.apiKey });

  if (config.indexHost && config.indexName) {
    return client.index<PineconeRecordFields>({
      host: config.indexHost,
      name: config.indexName,
      namespace: config.namespace,
    });
  }

  if (config.indexHost) {
    return client.index<PineconeRecordFields>({
      host: config.indexHost,
      namespace: config.namespace,
    });
  }

  return client.index<PineconeRecordFields>({
    name: config.indexName!,
    namespace: config.namespace,
  });
}

function buildEmbeddedText(chunk: KnowledgeChunk) {
  return [
    `Title: ${chunk.title}`,
    `Section: ${chunk.section}`,
    `Tags: ${chunk.tags.join(", ")}`,
    `Content: ${chunk.content}`,
  ].join("\n");
}

function parseTags(rawTags: unknown) {
  if (Array.isArray(rawTags)) {
    return rawTags.filter((value): value is string => typeof value === "string");
  }

  if (typeof rawTags === "string" && rawTags.trim()) {
    return rawTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
}

export async function searchPineconeKnowledge(query: string): Promise<PineconeKnowledgeHit[]> {
  const index = getPineconeIndex();
  const config = getPineconeConfig();

  if (!index) {
    return [];
  }

  const response = await index.searchRecords({
    query: {
      inputs: {
        [config.textField]: query,
      },
      topK: config.topK,
    },
    fields: [config.textField, "title", "section", "content", "tagsText"],
  });

  const hits = response.result?.hits ?? [];

  return hits
    .map((hit) => {
      const fields = (hit.fields ?? {}) as PineconeRecordFields;
      const title = typeof fields.title === "string" ? fields.title : "";
      const section = typeof fields.section === "string" ? fields.section : "";
      const content = typeof fields.content === "string" ? fields.content : "";
      const tags = parseTags(fields.tagsText);

      if (!title || !content) {
        return null;
      }

      return {
        id: hit._id,
        title,
        section,
        content,
        tags,
        score: typeof hit._score === "number" ? hit._score : 0,
      } satisfies PineconeKnowledgeHit;
    })
    .filter((hit): hit is PineconeKnowledgeHit => Boolean(hit));
}

export async function syncKnowledgeBaseToPinecone() {
  const index = getPineconeIndex();
  const config = getPineconeConfig();

  if (!index) {
    throw new Error(
      "Missing Pinecone configuration. Set PINECONE_API_KEY and either PINECONE_INDEX_HOST or PINECONE_INDEX_NAME.",
    );
  }

  await index.upsertRecords({
    records: knowledgeBase.map((chunk) => ({
      id: chunk.id,
      title: chunk.title,
      section: chunk.section,
      content: chunk.content,
      tagsText: chunk.tags.join(", "),
      [config.textField]: buildEmbeddedText(chunk),
    })),
  });

  return {
    count: knowledgeBase.length,
    namespace: config.namespace,
    textField: config.textField,
  };
}
