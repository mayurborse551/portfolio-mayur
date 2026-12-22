export type SkillCategoryId =
  "languages" | "frontend" | "backend" | "databases" | "tools" | "design";

export type SkillCategory = {
  id: SkillCategoryId;
  title: string;
  skills: readonly string[];
};

export const skillCategories: readonly SkillCategory[] = [
  { id: "frontend", title: "Frontend Development", skills: ["HTML", "CSS", "JavaScript", "React.js"] },
  { id: "languages", title: "Programming", skills: ["Java", "Python"] },
  { id: "backend", title: "Backend Development", skills: ["Node.js", "REST APIs"] },
  { id: "tools", title: "Cloud & Tools", skills: ["AWS Cloud", "Git", "GitHub", "VS Code"] },
];
