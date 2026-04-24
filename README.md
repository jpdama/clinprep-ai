# VenturePilot AI

VenturePilot AI is a public-facing AI assistant for student founders and small-business owners. It combines:

- a focused startup and business knowledge base for retrieval-augmented generation
- live web search through the OpenAI Responses API when a question needs current information
- a web interface and backend chat route ready for Vercel deployment

## What it does

VenturePilot helps users:

- validate business ideas
- shape lean startup plans
- compare pricing approaches
- think through go-to-market options
- structure customer discovery
- sharpen pitch narratives

## Stack

- Next.js App Router
- TypeScript
- OpenAI Responses API
- Local lightweight RAG over a curated business knowledge base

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
```

5. Deploy.

## Project files

- `app/page.tsx`: landing page and product framing
- `components/chat-shell.tsx`: chat interface
- `app/api/chat/route.ts`: backend chat endpoint
- `lib/knowledge-base.ts`: business knowledge library
- `lib/chat.ts`: retrieval, prompt assembly, and citation extraction
- `docs/one-page-summary.md`: assignment-ready summary

## Notes

- Web search uses OpenAI's built-in `web_search` tool. If the model uses web search, the UI surfaces source links.
- The knowledge base is intentionally narrow and business-specific so the assistant behaves like a product, not a generic chatbot.
