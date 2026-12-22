export type LeadershipActivity = {
  id: string;
  title: string;
  organisation: string;
  year: string;
  category: "Leadership" | "Sports" | "Competition";
  prominent?: boolean;
};

export const leadershipActivities: readonly LeadershipActivity[] = [
  {
    id: "discipline-head-ascend",
    title: "Discipline Head",
    organisation: "ASCEND Event · K. K. Wagh Institute, Nashik",
    year: "",
    category: "Leadership",
    prominent: true,
  },
  {
    id: "box-cricket",
    title: "Player",
    organisation: "Box Cricket Tournament · C. B. Patel College, Surat",
    year: "",
    category: "Sports",
  },
  {
    id: "mspa-group-project",
    title: "Participant",
    organisation: "MSPA Group Project Competition · K. K. Wagh Institute, Nashik",
    year: "2026",
    category: "Competition",
  },
  {
    id: "coding-competition",
    title: "Participant",
    organisation: "Coding Competition · K. K. Wagh Institute, Nashik",
    year: "",
    category: "Competition",
  },
  {
    id: "canva-poster",
    title: "Participant",
    organisation: "Canva Poster Making Competition · C. B. Patel College, Surat",
    year: "2026",
    category: "Competition",
  },
];
