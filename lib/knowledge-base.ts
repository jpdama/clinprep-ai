export type KnowledgeChunk = {
  id: string;
  title: string;
  section: string;
  content: string;
  tags: string[];
};

export const knowledgeBase: KnowledgeChunk[] = [
  {
    id: "kb-week-planning",
    title: "Weekly Planning System",
    section: "Productivity",
    tags: ["planning", "weekly plan", "priorities", "calendar", "time management"],
    content:
      "A strong weekly plan starts by separating fixed commitments from discretionary work. The best sequence is to list deadlines, rank priorities, estimate effort, and then assign realistic blocks on the calendar. Important work should be broken into the next visible actions rather than vague goals. A useful weekly plan includes top outcomes for the week, the critical tasks that support them, and a fallback rule for what gets cut if time becomes constrained.",
  },
  {
    id: "kb-decision-framework",
    title: "Decision-Making Framework",
    section: "Structured thinking",
    tags: ["decision", "tradeoffs", "options", "criteria", "analysis"],
    content:
      "A good decision process starts by naming the real choice, the alternatives, and the decision criteria. Criteria often include impact, urgency, cost, effort, downside risk, and reversibility. When uncertainty is high, the goal is not perfect confidence but a defensible next move. Helpful outputs include a recommendation, the strongest reasons for and against it, what assumptions are driving the choice, and what evidence would change the recommendation.",
  },
  {
    id: "kb-writing",
    title: "Professional Writing Patterns",
    section: "Communication",
    tags: ["writing", "email", "message", "draft", "communication"],
    content:
      "Strong professional writing is clear about purpose, audience, and requested action. The best drafts lead with context, then explain the key point, then make the ask or recommendation explicit. Most weak messages are too long, too indirect, or bury the actual request. Good outputs should be concise, easy to scan, and written in a tone that matches the situation: professional, confident, and respectful.",
  },
  {
    id: "kb-research",
    title: "Research Synthesis",
    section: "Analysis",
    tags: ["research", "summary", "synthesis", "compare", "evidence"],
    content:
      "Useful research does not stop at collecting sources. It organizes them into claims, evidence, disagreements, and implications. A strong synthesis explains what matters, what is uncertain, what patterns repeat, and what the user should do with the information. When time is short, the best format is often a ranked list of takeaways, followed by the supporting evidence and any limitations.",
  },
  {
    id: "kb-school-work",
    title: "Coursework and Project Support",
    section: "Academic execution",
    tags: ["school", "class", "assignment", "project", "coursework"],
    content:
      "Academic work improves when large assignments are decomposed into stages: understand the rubric, define the required deliverables, gather material, draft the structure, and then refine. A good assistant should help clarify the professor's objective, identify what is explicitly required, and turn the assignment into a short execution plan. The most useful outputs are outlines, draft sections, summaries, and checklists tied directly to the prompt.",
  },
  {
    id: "kb-execution",
    title: "Task Execution and Next Steps",
    section: "Execution",
    tags: ["task", "checklist", "next steps", "execution", "prioritization"],
    content:
      "When someone feels stuck, the right move is usually to reduce ambiguity. Convert the task into a sequence of visible actions with owners, deadlines, and dependencies. The first next step should be small enough to start immediately but meaningful enough to create progress. If a plan is too vague to execute, it is not really a plan yet.",
  },
  {
    id: "kb-business",
    title: "Business and Career Thinking",
    section: "Professional strategy",
    tags: ["business", "career", "professional", "strategy", "opportunities"],
    content:
      "Good professional decisions balance immediate opportunities with longer-term positioning. Strong analysis considers skills being built, relationships being strengthened, visibility created, and optionality gained. The best recommendations do not just answer what sounds good today. They also consider what compounds over time.",
  },
  {
    id: "kb-meetings",
    title: "Meeting and Conversation Prep",
    section: "Preparation",
    tags: ["meeting", "conversation", "prep", "agenda", "questions"],
    content:
      "Strong meeting preparation starts by defining the goal, the key questions, and the desired outcome before the conversation happens. Useful prep materials include a short agenda, the context the other person needs, likely objections, and the decisions that need to be made. After the meeting, the highest-value move is a clean summary with action items, owners, and deadlines.",
  },
];
