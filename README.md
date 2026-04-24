# ClinPrep AI

ClinPrep AI is a public-facing AI assistant for nursing students. It is designed for coursework, study review, skills-lab prep, simulation prep, clinical communication practice, and NCLEX-style concept review.

## Live Links

- Live app: https://clinprep-ai-murex.vercel.app/
- Public GitHub repo: https://github.com/jpdama/clinprep-ai
- One-page summary: docs/one-page-summary.md

It combines:

- a focused knowledge base for retrieval-augmented generation
- optional Pinecone-backed vector retrieval aligned with the course tutorial
- live web search through the OpenAI Responses API when a question needs current information
- a web interface and backend chat route ready for Vercel deployment

## What it does

ClinPrep AI can help users:

- understand nursing fundamentals and clinical reasoning
- practice prioritization and safety logic
- review isolation precautions, assessment logic, SBAR, and care plans
- walk through dosage-calculation setup and verification habits
- study with NCLEX-style rationale and concept review

## Stack

- Next.js App Router
- TypeScript
- OpenAI Responses API
- Local lightweight RAG over a curated nursing knowledge base

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Create your local environment file:

```bash
cp env.template .env.local
```

3. Add your OpenAI API key to `.env.local`.

4. Start the app:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Create a new public GitHub repository for this project.
2. Push this code to that repository.
3. Import the repo into Vercel.
4. Add these environment variables in Vercel:

```text
OPENAI_API_KEY
OPENAI_MODEL
PINECONE_API_KEY
PINECONE_INDEX_NAME
PINECONE_INDEX_HOST
PINECONE_NAMESPACE
PINECONE_TEXT_FIELD
```

5. Deploy.

## Pinecone Setup

If you want to follow the tutorial path, create a Pinecone index and then sync the assistant knowledge into it.

1. Set the Pinecone variables in `.env.local`
2. In Pinecone, create an integrated inference index such as the tutorial's `my-ai` index with `llama-text-embed-v2`
3. Use `text` as the embedded text field unless you intentionally change `PINECONE_TEXT_FIELD`
3. Run:

```bash
npm run sync:pinecone
```

4. Keep the same Pinecone variables in Vercel

The app will automatically use Pinecone for RAG when those variables are present. If Pinecone is missing or empty, it falls back to the built-in local knowledge base.

## Project files

- `app/page.tsx`: landing page and product framing
- `components/chat-shell.tsx`: chat interface
- `app/api/chat/route.ts`: backend chat endpoint
- `lib/knowledge-base.ts`: knowledge library
- `lib/assistant-profile.ts`: assistant persona and nursing-study configuration
- `lib/chat.ts`: retrieval, prompt assembly, and citation extraction
- `docs/one-page-summary.md`: assignment-ready summary

## Notes

- Web search uses OpenAI's built-in `web_search` tool and is restricted to authoritative medical and nursing domains.
- The app is for educational support only and should not be used as a substitute for real patient-specific clinical decision-making.
