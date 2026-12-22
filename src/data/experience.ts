export type Experience = {
  id: string;
  title: string;
  company: string;
  type: string;
  duration: string;
  description: string;
  tags: readonly string[];
};

export const experience: readonly Experience[] = [];
