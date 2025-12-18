import { z } from "zod";

export const ExperienceProfileSchema = z.object({
  sector: z.string().min(1, "Sector is required"),
  projectTypologies: z.string().min(1, "Project typologies are required"),
  coreExpertise: z.string().min(1, "Core expertise is required"),
  peripheryFunctions: z.string().optional(),
  contractContext: z.string().optional(),
});

export type ExperienceProfile = z.infer<typeof ExperienceProfileSchema>;

export interface Message {
  id: string;
  role: "agent" | "user";
  content: string;
  intent?: string; // For agent messages: "Exploring: Decision trade-offs"
  timestamp: Date;
}

export interface SessionState {
  stage: "early" | "mid" | "late";
  themes: string[];
  depth: "descriptive" | "diagnostic" | "reflective" | "abstracted";
  sensitivity: "low" | "medium" | "high";
}

// Simulated "LLM" responses based on the provided text file
const QUESTIONS = [
  {
    intent: "Contextual pattern recognition",
    text: "Reflecting on your time in [SECTOR], specifically regarding [PROJECT_TYPE], what tended to be the earliest weak signal that a project’s governance structure was misaligned with its technical reality?",
    depth: "diagnostic"
  },
  {
    intent: "Decision trade-off articulation",
    text: "In moments where you had to balance commercial pressure against technical integrity, can you walk me through a specific instance where the 'right' technical decision was commercially dangerous? How did you navigate that friction?",
    depth: "reflective"
  },
  {
    intent: "Interface friction and misalignment",
    text: "You mentioned [INTERFACE_FUNCTION] as a key interface. In your experience, where does the translation between your function and theirs typically break down? Is it a language problem, an incentive problem, or something else?",
    depth: "diagnostic"
  },
  {
    intent: "Signal detection",
    text: "Others with similar experience have described a 'drift' in quality standards that happens almost imperceptibly before a major failure. Does that resonate with your experience? If so, what were the subtle indicators you now wish you'd acted on earlier?",
    depth: "abstracted"
  }
];

export const MOCK_THEMES = [
  "Governance/Reality Mismatch",
  "Commercial/Technical Tension",
  "Silent Failure Modes",
  "Incentive Misalignment"
];

export function getNextQuestion(profile: ExperienceProfile, turnCount: number): { text: string; intent: string; depth: string } {
  const index = turnCount % QUESTIONS.length;
  const template = QUESTIONS[index];
  
  let text = template.text
    .replace("[SECTOR]", profile.sector)
    .replace("[PROJECT_TYPE]", profile.projectTypologies)
    .replace("[INTERFACE_FUNCTION]", profile.peripheryFunctions || "operations");

  return {
    text,
    intent: template.intent,
    depth: template.depth
  };
}
