import { BookOpen } from "lucide-react";

import { learningProgrammes } from "@/data/learning";

import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

export function Learning() {
  return (
    <Section id="learning">
      <SectionHeading
        id="learning"
        index="06"
        label="Learning"
        title="Continuous learning."
        description="Learning programmes and areas of ongoing development."
      />

      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {learningProgrammes.map((item, index) => (
          <li key={item.id}>
            <Reveal delay={index * 80} className="h-full">
              <article className="group flex h-full gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft hover:shadow-lift sm:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-text">
                  <BookOpen className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow text-muted-foreground">{item.status}</p>
                  <h3 className="mt-2 font-display text-lg font-medium tracking-tight">
                    {item.title}
                  </h3>
                  {item.organisation && (
                    <p className="mt-2 text-sm text-muted-foreground">{item.organisation}</p>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
