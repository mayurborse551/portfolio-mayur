export type Education = {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  performance: string;
  compact?: boolean;
};

export const education: readonly Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution:
      "K. K. Wagh Institute of Engineering Education & Research, Nashik, Maharashtra",
    duration: "Currently Pursuing",
    performance: "Admission Year: 2025 · Academic Session: 2025–2026",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution:
      "C. B. Patel Computer College, Surat · Veer Narmad South Gujarat University, Surat",
    duration: "2025",
    performance: "CGPA: 5.98/10 · Percentage: 59.80% · Result: Second Class",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (12th)",
    institution: "Gujarat Secondary and Higher Secondary Education Board",
    duration: "2022",
    performance: "571/750 · 76.13%",
    compact: true,
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (10th)",
    institution: "Gujarat Secondary and Higher Secondary Education Board",
    duration: "2020",
    performance: "449/600 · 74.83%",
    compact: true,
  },
];
