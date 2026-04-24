export type KnowledgeChunk = {
  id: string;
  title: string;
  section: string;
  content: string;
  tags: string[];
};

export const knowledgeBase: KnowledgeChunk[] = [
  {
    id: "kb-adpie",
    title: "Nursing Process: ADPIE",
    section: "Fundamentals",
    tags: ["adpie", "nursing process", "assessment", "diagnosis", "planning", "implementation", "evaluation"],
    content:
      "The nursing process is a structured cycle: assessment, diagnosis, planning, implementation, and evaluation. Assessment comes before conclusions. Nursing diagnoses focus on human responses to health conditions, not medical diagnoses. Planning should define measurable patient-centered outcomes and nursing interventions. Evaluation checks whether outcomes were met and whether the plan needs revision.",
  },
  {
    id: "kb-prioritization",
    title: "Prioritization Frameworks",
    section: "Clinical reasoning",
    tags: ["prioritization", "abc", "maslow", "safety", "unstable", "urgent"],
    content:
      "Nursing prioritization often starts with airway, breathing, circulation, then safety, then urgent changes from baseline. Unstable, acute, and unexpected findings usually take priority over chronic, expected, or already-managed problems. Maslow can help when ABC threats are not dominant, but physiological safety still comes first. Good prioritization answers should explain why one patient or intervention is seen first, not just name the choice.",
  },
  {
    id: "kb-med-safety",
    title: "Medication Safety Basics",
    section: "Medication administration",
    tags: ["medication", "rights", "safety", "dosage", "high-alert", "administration"],
    content:
      "Medication administration depends on safe habits: verify the medication order, use at least two patient identifiers, check allergies, confirm the right medication, dose, route, time, and documentation, and stay alert to the right indication and response. High-alert medications require extra caution and often an independent double-check under facility policy. Students should never rely on memory alone for dosage or administration decisions and must verify with approved references and supervision.",
  },
  {
    id: "kb-isolation",
    title: "Standard and Transmission-Based Precautions",
    section: "Infection prevention",
    tags: ["isolation", "ppe", "contact", "droplet", "airborne", "infection control"],
    content:
      "Standard precautions apply to all patients and include hand hygiene plus appropriate PPE based on anticipated exposure. Transmission-based precautions add measures for contact, droplet, or airborne spread. Students should understand what PPE is needed, what room setup is typical, and why the precaution matters. Good study answers should distinguish routine practice from situation-specific facility policy.",
  },
  {
    id: "kb-assessment",
    title: "Head-to-Toe Assessment Logic",
    section: "Assessment",
    tags: ["assessment", "head-to-toe", "focused assessment", "abnormal findings", "baseline"],
    content:
      "A useful nursing assessment is systematic, organized, and tied to what findings are normal versus concerning. Students should connect findings to body systems, patient history, and changes from baseline. The point is not memorizing isolated facts but recognizing patterns such as respiratory distress, fluid overload, infection indicators, altered perfusion, or neurologic change that may require escalation.",
  },
  {
    id: "kb-sbar",
    title: "SBAR Communication",
    section: "Clinical communication",
    tags: ["sbar", "handoff", "report", "communication", "provider call"],
    content:
      "SBAR stands for situation, background, assessment, and recommendation. Strong SBAR communication is concise, clinically relevant, and organized so the listener can act quickly. Students should present the immediate issue, essential context, what they assessed, and what they are requesting or recommending. Good practice answers sound like a real handoff, not a textbook paragraph.",
  },
  {
    id: "kb-dosage",
    title: "Dosage Calculation Habits",
    section: "Math and medication prep",
    tags: ["dosage", "calculation", "units", "dimensional analysis", "safe math"],
    content:
      "Safe dosage work starts with unit consistency, careful setup, and independent checking. Students should write out the formula or dimensional analysis steps, confirm what the order asks for, convert units correctly, and consider whether the final answer is clinically reasonable. A correct number is not enough if the setup is unsafe or the units are wrong.",
  },
  {
    id: "kb-nclex",
    title: "NCLEX-Style Study Method",
    section: "Exam preparation",
    tags: ["nclex", "exam", "rationale", "study", "practice questions"],
    content:
      "NCLEX-style studying is strongest when students focus on rationale, pattern recognition, and safe prioritization instead of memorizing isolated answers. Good review should explain why the correct answer is best and why the distractors are weaker. Practice is most useful when it trains test-taking logic, safety awareness, and recognition of unstable versus stable findings.",
  },
  {
    id: "kb-careplan",
    title: "Care Plan Building Blocks",
    section: "Care planning",
    tags: ["care plan", "outcomes", "interventions", "evaluation", "nursing diagnosis"],
    content:
      "A solid care plan connects assessment findings to nursing diagnoses, measurable outcomes, targeted interventions, and evaluation criteria. Interventions should be specific enough to act on and tied to the problem being addressed. Students do better when they explain the rationale behind each intervention instead of treating care plans as a copying exercise.",
  },
];
