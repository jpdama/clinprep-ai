# JP Copilot

This project is now structured as a personal AI assistant template. The current working profile is `JP Copilot`, but the persona is driven by a single config file so it can be quickly rewritten around the actual owner.

It combines:

- a focused knowledge base for retrieval-augmented generation
- live web search through the OpenAI Responses API when a question needs current information
- a web interface and backend chat route ready for Vercel deployment

## What it does

The assistant can help users:

- plan work
- research topics
- draft messages and documents
- structure decisions
- turn goals into checklists and next steps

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

## Personalization

Most persona edits can now be done in:

- `lib/assistant-profile.ts`
- `lib/knowledge-base.ts`
- `docs/personalization-inputs.md`

## Project files

- `app/page.tsx`: landing page and product framing
- `components/chat-shell.tsx`: chat interface
- `app/api/chat/route.ts`: backend chat endpoint
- `lib/knowledge-base.ts`: knowledge library
- `lib/assistant-profile.ts`: assistant persona and owner profile
- `lib/chat.ts`: retrieval, prompt assembly, and citation extraction
- `docs/one-page-summary.md`: assignment-ready summary
- `docs/personalization-inputs.md`: the short intake to finish customization

## Notes

- Web search uses OpenAI's built-in `web_search` tool. If the model uses web search, the UI surfaces source links.
- The fastest way to customize the app is to send back the intake in `docs/personalization-inputs.md` and then update `lib/assistant-profile.ts`.
