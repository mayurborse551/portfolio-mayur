import { Award, Medal, Trophy } from "lucide-react";

import { leadershipActivities } from "@/data/leadership";

import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const icons = {
  Leadership: Award,
  Sports: Medal,
  Competition: Trophy,
};

export function Leadership() {
  return (
    <Section id="leadership" tone="surface">
      <SectionHeading
        id="leadership"
        index="07"
        label="Leadership & Activities"
        title="Beyond the classroom."
        description="Leadership responsibilities, sports participation and academic competitions."
      />

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {leadershipActivities.map((item, index) => {
          const Icon = icons[item.category];
          return (
            <li key={item.id} className={item.prominent ? "sm:col-span-2 lg:col-span-1" : undefined}>
              <Reveal delay={index * 70} className="h-full">
                <article
                  className={
                    item.prominent
                      ? "group flex h-full gap-4 rounded-2xl border border-brand-soft/70 bg-card p-6 shadow-lift transition-all duration-300 hover:-translate-y-0.5"
                      : "group flex h-full gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft"
                  }
                >
                  <span
                    className={
                      item.prominent
                        ? "flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"
                        : "flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-text"
                    }
                  >
                    <Icon className={item.prominent ? "size-5" : "size-4"} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow text-muted-foreground">{item.category}</p>
                    <h3
                      className={
                        item.prominent
                          ? "mt-2 font-display text-xl font-medium tracking-tight"
                          : "mt-2 font-display text-base font-medium tracking-tight"
                      }
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.organisation}</p>
                    {item.year && (
                      <p className="mt-3 font-detail text-xs font-medium text-brand-text">
                        {item.year}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
