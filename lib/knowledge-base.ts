export type KnowledgeChunk = {
  id: string;
  title: string;
  section: string;
  content: string;
  tags: string[];
};

export const knowledgeBase: KnowledgeChunk[] = [
  {
    id: "kb-lean-canvas",
    title: "Lean Canvas Foundations",
    section: "Idea validation",
    tags: ["lean canvas", "problem", "solution", "startup", "validation"],
    content:
      "A strong early-stage business concept is built around a clear customer problem, a specific target segment, a compelling value proposition, and a realistic unfair advantage. Founders should avoid writing for 'everyone' and instead define the first narrow segment with the most urgent pain. The first version of a business model should stay lightweight: problem, current alternatives, solution, channels, revenue, costs, key metrics, and unfair advantage. The purpose of the canvas is not perfection. It is to expose assumptions that need validation through interviews, landing pages, pilots, and real buyer behavior.",
  },
  {
    id: "kb-customer-discovery",
    title: "Customer Discovery Interviews",
    section: "Research",
    tags: ["customer discovery", "interviews", "pain points", "research"],
    content:
      "Customer discovery should focus on understanding existing behavior before pitching a solution. Good questions ask what the customer is already doing, how often the problem appears, what it costs when it happens, and who makes the buying decision. Early interviews should look for repeated language, repeated workflow failures, and signs of urgency. A useful output is a ranked list of jobs-to-be-done, pain points, workarounds, and proof that the problem is expensive or frustrating enough to justify change.",
  },
  {
    id: "kb-pricing",
    title: "Pricing Model Selection",
    section: "Monetization",
    tags: ["pricing", "subscription", "value-based pricing", "unit economics"],
    content:
      "Pricing strategy should match how customers experience value. Subscription pricing works when value is ongoing and repeatable. Usage-based pricing fits when value scales with consumption. Tiered pricing is useful when buyers have different sophistication levels or team sizes. Early-stage teams should test price sensitivity with anchored ranges, paid pilots, and willingness-to-pay conversations. A low price can reduce friction, but it can also signal weak value and make customer acquisition economics harder to sustain.",
  },
  {
    id: "kb-gtm",
    title: "Go-To-Market Planning",
    section: "Launch",
    tags: ["go to market", "channels", "positioning", "launch"],
    content:
      "A go-to-market plan connects a target segment, message, channel, offer, and conversion path. The most common failure is trying too many channels before one has traction. Teams should choose a single primary acquisition motion first, such as founder-led outreach, campus partnerships, SEO, paid social, or local referrals. A good GTM plan names one ideal customer profile, one core promise, one main acquisition channel, and one measurable funnel from awareness to activation.",
  },
  {
    id: "kb-competition",
    title: "Competitive Positioning",
    section: "Strategy",
    tags: ["competition", "positioning", "differentiation", "alternatives"],
    content:
      "Competitive analysis should compare alternatives from the customer's point of view, not just list other companies. A startup competes against direct products, indirect substitutes, spreadsheets, agencies, consultants, and the option to do nothing. Good positioning explains why a specific buyer should switch, why now matters, and what tradeoff makes the product uniquely credible. Differentiation is strongest when it is tied to speed, specialization, measurable outcomes, lower complexity, or better fit for an underserved segment.",
  },
  {
    id: "kb-unit-economics",
    title: "Unit Economics Basics",
    section: "Finance",
    tags: ["cac", "ltv", "margin", "unit economics", "finance"],
    content:
      "Unit economics explain whether growth creates value or destroys it. Teams should estimate customer acquisition cost, contribution margin, gross margin, payback period, and retention. Even rough numbers improve decisions because they force assumptions into the open. If acquisition costs are high, retention is weak, or gross margins are thin, the business model may need higher pricing, cheaper channels, stronger onboarding, or a different segment. Early estimates can be directional, but they should still tie to a plausible operating model.",
  },
  {
    id: "kb-pitch",
    title: "Pitch Narrative Structure",
    section: "Fundraising and persuasion",
    tags: ["pitch", "storytelling", "investor", "presentation"],
    content:
      "Strong pitches move in a disciplined order: problem, customer, solution, proof, market, business model, go-to-market, competition, team, and ask. The best narrative does not dump information. It creates momentum by showing that the pain is real, the segment is clear, the product is credible, and the team understands the path to traction. Founders should support claims with evidence like interview patterns, pilots, waitlists, revenue, partnerships, or behavioral signals from users.",
  },
  {
    id: "kb-operations",
    title: "Small-Business Operations Checklist",
    section: "Execution",
    tags: ["operations", "small business", "process", "cash flow"],
    content:
      "For local and service businesses, execution quality matters as much as strategy. Owners need a repeatable service workflow, clear scheduling and fulfillment steps, a simple cash collection process, a follow-up loop for repeat business, and basic reporting on revenue, costs, and capacity. Many small businesses fail from inconsistent execution and poor cash timing rather than weak demand. A practical plan should include service delivery steps, staffing assumptions, quality controls, and a weekly cash review.",
  },
];
