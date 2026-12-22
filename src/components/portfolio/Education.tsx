import { GraduationCap } from "lucide-react";

import { education } from "@/data/education";

import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

export function Education() {
  return (
    <Section id="education">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading
          id="education"
          index="08"
          label="Education"
          title="Academic background."
          className="lg:sticky lg:top-28 lg:self-start"
        />

        <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-border">
          {education.map((item, index) => (
            <li key={item.id} className="relative pl-10">
              <span
                aria-hidden="true"
                className="absolute top-8 left-0 flex size-[15px] items-center justify-center rounded-full border border-brand-soft bg-background"
              >
                <span className="size-1.5 rounded-full bg-brand-soft" />
              </span>
              <Reveal delay={index * 80}>
                <article
                  className={
                    item.compact
                      ? "grid gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft hover:shadow-lift sm:grid-cols-[auto_minmax(0,1fr)]"
                      : "grid gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft hover:shadow-lift sm:grid-cols-[auto_minmax(0,1fr)] sm:p-7"
                  }
                >
                  <span
                    className={
                      item.compact
                        ? "flex size-10 items-center justify-center rounded-xl bg-accent text-brand-text"
                        : "flex size-11 items-center justify-center rounded-xl bg-accent text-brand-text"
                    }
                  >
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
                      <h3
                        className={
                          item.compact
                            ? "font-display text-lg font-medium tracking-tight"
                            : "font-display text-xl font-medium tracking-tight"
                        }
                      >
                        {item.degree}
                      </h3>
                      <p className="eyebrow pt-1.5 text-muted-foreground">{item.duration}</p>
                    </div>
                    <p className="mt-1 text-sm font-medium text-brand-text">{item.institution}</p>
                    <p
                      className={
                        item.compact
                          ? "mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-detail text-xs font-medium text-muted-foreground"
                          : "mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-detail text-xs font-medium text-muted-foreground"
                      }
                    >
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
                      {item.performance}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
