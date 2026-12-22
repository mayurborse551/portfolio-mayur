export type Project = {
  id: string;
  title: string;
  category: string;
  projectType: string;
  description: string;
  tags: readonly string[];
  highlights: readonly string[];
  /** Leave empty ("") until the real link exists. */
  githubUrl: string;
  liveUrl: string;
  /** Optional thumbnail URL. Without one, an abstract placeholder is drawn. */
  image: string;
  /** Featured projects get the large cards at the top of the gallery. */
  featured: boolean;
};

export const projects: readonly Project[] = [
  {
    id: "nocara-dark",
    title: "Nocara Dark",
    category: "Web Development",
    projectType: "Independently Developed Project",
    description:
      "A modern web development project featuring a sophisticated dark-themed interface, with clean layouts, intuitive navigation and a consistent visual style.",
    tags: [],
    highlights: [
      "Modern dark-themed user interface",
      "Clean and structured page layouts",
      "Thoughtful styling and visual consistency",
      "User-friendly interface design",
      "Independently developed implementation",
    ],
    githubUrl: "",
    liveUrl: "",
    image: "",
    featured: true,
  },
  {
    id: "expense-tracking-splitting",
    title: "Expense Tracking & Splitting System",
    category: "Academic Project",
    projectType: "Academic Project",
    description:
      "An application for personal expense management and shared expense tracking, organised around recording spending and distributing expenses between multiple individuals.",
    tags: [],
    highlights: [
      "Expense recording and tracking",
      "Expense categorisation",
      "Shared expense management",
      "Expense splitting between individuals",
      "Expense record management",
    ],
    githubUrl: "",
    liveUrl: "",
    image: "",
    featured: true,
  },
  {
    id: "kumbh-ml",
    title: "Kumbh ML – AI-Based Complaint Management System",
    category: "AI/ML + Full Stack",
    projectType: "Team Project",
    description:
      "An AI-powered complaint management system that streamlines complaint processing through automated classification and department-based routing.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "FastAPI",
      "TF-IDF",
      "Linear SVM",
      "CLIP",
    ],
    highlights: [
      "Online complaint submission and management",
      "Automatic complaint categorisation",
      "NLP-based text classification",
      "Image-based complaint classification",
      "Department-based complaint routing",
      "Administrative complaint management",
    ],
    githubUrl: "",
    liveUrl: "",
    image: "",
    featured: false,
  },
];
