export type LearningProgramme = {
  id: string;
  title: string;
  organisation: string;
  status: "Learning Programme";
};

export const learningProgrammes: readonly LearningProgramme[] = [
  {
    id: "ai-fundamentals",
    title: "AI Fundamentals: Foundations for Understanding AI",
    organisation: "",
    status: "Learning Programme",
  },
  {
    id: "intro-generative-ai",
    title: "Introduction to Generative AI – Artificial Intelligence and Machine Learning",
    organisation: "",
    status: "Learning Programme",
  },
];
