export type LearningProgramme = {
  id: string;
  title: string;
  status: "Completed";
};

export const learningProgrammes: readonly LearningProgramme[] = [
  {
    id: "ai-fundamentals",
    title: "AI Fundamentals: Foundations for Understanding AI",
    status: "Completed",
  },
  {
    id: "intro-generative-ai",
    title: "Introduction to Generative AI – Artificial Intelligence and Machine Learning",
    status: "Completed",
  },
];
