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
          <span className="eyebrow">Nursing Education AI</span>
          <h1 className="hero-title">{assistantProfile.assistantName}</h1>
          <p className="hero-copy">
            {assistantProfile.tagline} {assistantProfile.assistantName} is built to help
            nursing students prepare for class, skills labs, simulations, clinicals, and
            exam review with retrieval-augmented guidance and current sourced research when
            needed.
          </p>

          <div className="hero-metrics">
            <div className="metric">
              <strong>RAG</strong>
              <span>Built-in nursing study and training knowledge base</span>
            </div>
            <div className="metric">
              <strong>Live Web</strong>
              <span>Authoritative medical and nursing sources when current info matters</span>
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
        Educational support only. It is not a substitute for instructors, preceptors, facility
        policy, or licensed clinical judgment.
      </p>
    </main>
  );
}
