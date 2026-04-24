import { ChatShell } from "@/components/chat-shell";
import { assistantProfile } from "@/lib/assistant-profile";

const expertiseCards = assistantProfile.expertise.map((item) => ({
  title: item,
  body: `${assistantProfile.assistantName} is configured to support ${item.toLowerCase()} with structured, usable outputs instead of generic advice.`,
}));

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-card">
          <span className="eyebrow">Personal AI Assistant</span>
          <h1 className="hero-title">{assistantProfile.assistantName}</h1>
          <p className="hero-copy">
            {assistantProfile.tagline} {assistantProfile.assistantName} is designed around{" "}
            {assistantProfile.ownerName}
            {"'s"} priorities, workflows, and decision-making style,
            with retrieval-augmented guidance and live research when current context matters.
          </p>

          <div className="hero-metrics">
            <div className="metric">
              <strong>RAG</strong>
              <span>Built-in knowledge library that can be personalized to you</span>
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
              {assistantProfile.audience}
            </div>
            <div className="audience-item">
              <strong>Why this exists</strong>
              {assistantProfile.valueProposition}
            </div>
          </div>
        </div>

        <ChatShell initialPrompts={assistantProfile.quickPrompts} />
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
          <p>{assistantProfile.assistantName} focuses on {assistantProfile.expertise.join(", ")}.</p>
        </article>
        <article className="panel">
          <h3>Target audience</h3>
          <p>{assistantProfile.audience}</p>
        </article>
        <article className="panel">
          <h3>Product pitch</h3>
          <p>{assistantProfile.valueProposition}</p>
        </article>
      </section>

      <p className="footer-note">
        This project is built as a new repo and tuned for fast personalization plus Vercel deployment.
      </p>
    </main>
  );
}
