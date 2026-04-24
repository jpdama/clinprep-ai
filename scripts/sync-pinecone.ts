import { loadEnvConfig } from "@next/env";

import { syncKnowledgeBaseToPinecone } from "../lib/pinecone";

async function main() {
  loadEnvConfig(process.cwd());

  const result = await syncKnowledgeBaseToPinecone();

  console.log(
    `Synced ${result.count} knowledge records to Pinecone namespace "${result.namespace}" using text field "${result.textField}".`,
  );
}

main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : "Failed to sync the Pinecone knowledge base.",
  );
  process.exit(1);
});
