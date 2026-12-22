export type NavItem = { id: string; label: string };

/** Order here is the order in the navigation bar and footer. */
export const navItems: readonly NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "learning", label: "Learning" },
  { id: "leadership", label: "Activities" },
  { id: "contact", label: "Contact" },
];

export const navIds: readonly string[] = navItems.map((item) => item.id);
