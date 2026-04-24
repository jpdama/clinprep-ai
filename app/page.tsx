import { ChatShell } from "@/components/chat-shell";

const quickPrompts = [
  "Turn a rough startup idea into a one-page business concept.",
  "Compare three pricing models for a B2B SaaS product.",
  "Outline a 30-day customer discovery plan for a campus startup.",
  "Build a lean launch plan for a local service business.",
];

const expertiseCards = [
  {
    title: "Business model design",
    body:
      "VenturePilot helps founders turn scattered ideas into structured offers, customer segments, channels, pricing, and operating assumptions.",
  },
  {
    title: "Startup research",
    body:
      "It blends a built-in business knowledge base with live web search when a user needs current market signals, competitors, or trends.",
  },
  {
    title: "Actionable outputs",
    body:
      "The assistant is tuned for concrete deliverables: customer discovery plans, pricing experiments, pitch narratives, GTM drafts, and validation checklists.",
  },
];

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-card">
          <span className="eyebrow">Business AI Assistant</span>
          <h1 className="hero-title">VenturePilot AI</h1>
          <p className="hero-copy">
            VenturePilot AI is a strategy copilot for student founders and small-business
            owners. It helps users pressure-test business ideas, sharpen customer
            positioning, compare pricing approaches, and shape launch plans with a mix of
            retrieval-augmented guidance and live research.
          </p>

          <div className="hero-metrics">
            <div className="metric">
              <strong>RAG</strong>
              <span>Built-in startup and small-business knowledge library</span>
            </div>
            <div className="metric">
              <strong>Live Web</strong>
              <span>Current facts when the question needs outside validation</span>
            </div>
            <div className="metric">
              <strong>Public</strong>
              <span>Ready for Vercel deployment and internet access</span>
            </div>
          </div>

          <div className="audience-list">
            <div className="audience-item">
              <strong>Primary audience</strong>
              BUSI488 students, early-stage founders, side-hustle builders, and local
              operators who need structured business help without hiring a consultant.
            </div>
            <div className="audience-item">
              <strong>Why it matters</strong>
              Most people do not need generic chatbot output. They need a business-specific
              assistant that can turn messy goals into decisions, plans, and next actions.
            </div>
          </div>
        </div>

        <ChatShell initialPrompts={quickPrompts} />
      </section>

      <section className="section-grid" aria-label="Product overview">
        {expertiseCards.map((card) => (
          <article className="panel" key={card.title}>
            <h2 className="section-title">{card.title}</h2>
            <p>{card.body}</p>
          </article>
        ))}
      </section>

      <section className="section-grid" aria-label="Deliverable summary">
        <article className="panel">
          <h3>Specific expertise</h3>
          <p>
            VenturePilot focuses on business idea validation, lean startup planning,
            pricing, go-to-market thinking, pitch development, and small-business operating
            decisions.
          </p>
        </article>
        <article className="panel">
          <h3>Target audience</h3>
          <p>
            Student entrepreneurs, first-time founders, and small-business owners who need
            fast, structured guidance while working through uncertainty.
          </p>
        </article>
        <article className="panel">
          <h3>Product pitch</h3>
          <p>
            VenturePilot creates value by compressing strategy work into a fast feedback
            loop. Instead of generic search or generic chat, it combines business-specific
            knowledge, current web research, and tailored action plans in one place.
          </p>
        </article>
      </section>

      <p className="footer-note">
        This project is built as a new repo and tuned for fast deployment on Vercel.
      </p>
    </main>
  );
}
