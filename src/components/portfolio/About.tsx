import { Compass, GraduationCap, Target, type LucideIcon } from "lucide-react";

import { profile } from "@/data/profile";

import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const icons: Record<(typeof profile.about.highlights)[number]["id"], LucideIcon> = {
  education: GraduationCap,
  interests: Compass,
  goals: Target,
};

export function About() {
  const { about } = profile;
  return (
    <Section id="about" tone="surface">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="about" index="01" label="About" title={about.heading} />
          <Reveal delay={100} className="mt-8 space-y-5 text-base text-muted-foreground sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        <ul className="grid content-start gap-4">
          {about.highlights.map((item, index) => {
            const Icon = icons[item.id];
            return (
              <li key={item.id}>
                <Reveal delay={index * 90}>
                  <article className="group flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft hover:shadow-lift">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-text">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="eyebrow text-muted-foreground">{item.label}</p>
                      <h3 className="mt-2 font-display text-lg font-medium tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
