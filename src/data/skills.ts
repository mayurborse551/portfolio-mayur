export type SkillCategoryId =
  "programming" | "frontend" | "backend" | "databases" | "ai" | "cloud" | "tools";

export type SkillCategory = {
  id: SkillCategoryId;
  title: string;
  skills: readonly string[];
};

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Responsive Web Design"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  { id: "databases", title: "Databases", skills: ["MongoDB"] },
  {
    id: "ai",
    title: "AI & Machine Learning",
    skills: ["NLP", "Text Classification", "Image Classification", "TF-IDF", "Linear SVM", "CLIP"],
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    skills: ["AWS Cloud", "Cloud Computing Fundamentals"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    skills: ["Git", "GitHub", "Visual Studio Code", "Vite"],
  },
];
