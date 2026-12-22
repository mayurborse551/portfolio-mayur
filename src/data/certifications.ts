export type Certification = {
  id: string;
  title: string;
  organisation: string;
  issued: string;
  credentialId: string;
  status: string;
  /** Leave empty ("") until the real link exists. */
  url: string;
};

export const certifications: readonly Certification[] = [
  {
    id: "adobe-analytics-foundation",
    title: "Adobe Analytics Foundation",
    organisation: "Adobe",
    issued: "February 2026",
    credentialId: "",
    status: "Credential",
    url: "",
  },
  {
    id: "role-of-technology-in-society",
    title: "Role of Technology in Society",
    organisation: "K. K. Wagh Institute of Engineering Education & Research, Nashik",
    issued: "September 2025",
    credentialId: "",
    status: "Credential",
    url: "",
  },
  {
    id: "aws-cloud-practitioner-essentials",
    title: "AWS Cloud Practitioner Essentials",
    organisation: "Amazon Web Services (AWS)",
    issued: "",
    credentialId: "",
    status: "Credential",
    url: "",
  },
];
