import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  PanelsTopLeft,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { skillCategories, type SkillCategoryId } from "@/data/skills";

import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { Tag } from "./Tag";

const icons: Record<SkillCategoryId, LucideIcon> = {
  programming: Code2,
  frontend: PanelsTopLeft,
  backend: Server,
  databases: Database,
  ai: BrainCircuit,
  cloud: Cloud,
  tools: Wrench,
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        id="skills"
        index="04"
        label="Skills"
        title="Tools I work with."
        description="Grouped by where they sit in the stack."
      />

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = icons[category.id];
          return (
            <li key={category.id}>
              <Reveal delay={(index % 3) * 80} className="h-full">
                <article className="group h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft hover:shadow-lift sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-brand-text transition-colors duration-300 group-hover:text-teal">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="eyebrow text-muted-foreground tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-medium tracking-tight">
                    {category.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <li key={`${skill}-${skillIndex}`}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
