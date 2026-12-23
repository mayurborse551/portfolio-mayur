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
      "An independently developed web interface centered on a dark visual theme. The work focuses on clear page structure, intuitive navigation and a consistent visual style.",
    tags: [],
    highlights: [
      "Dark-themed interface design",
      "Clear page structure and navigation",
      "Consistent visual styling",
      "Independently developed project",
    ],
    githubUrl: "",
    liveUrl: "",
    featured: true,
  },
  {
    id: "expense-tracking-splitting",
    title: "Expense Tracking & Splitting System",
    category: "Academic Project",
    projectType: "Academic Project",
    description:
      "An academic expense-management application for recording and categorising personal spending, organising shared expenses and splitting costs between users.",
    tags: [],
    highlights: [
      "Record and track expenses",
      "Categorise personal spending",
      "Organise shared expenses",
      "Split costs between users",
      "Keep expense records organised",
    ],
    githubUrl: "",
    liveUrl: "",
    featured: true,
  },
  {
    id: "kumbh-ml",
    title: "Kumbh ML – AI-Based Complaint Management System",
    category: "AI/ML + Full Stack",
    projectType: "Team Project",
    description:
      "A team-built complaint management application combining online submissions and administration with automated classification. Complaint text is classified using TF-IDF and a linear SVM, while CLIP supports image-based classification; the resulting categories guide department routing.",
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
      "Online complaint submission and administration",
      "TF-IDF and linear SVM text classification",
      "CLIP-based image classification",
      "Category-based department routing",
    ],
    githubUrl: "",
    liveUrl: "",
    featured: false,
  },
];
