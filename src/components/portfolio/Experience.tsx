import { experience } from "@/data/experience";

import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { Tag } from "./Tag";

export function Experience() {
  return (
    <Section id="experience">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading
          id="experience"
          index="02"
          label="Experience"
          title="Where I've worked."
          description="Roles, internships and other hands-on work, most recent first."
          className="lg:sticky lg:top-28 lg:self-start"
        />

        <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-border">
          {experience.map((item, index) => (
            <li key={item.id} className="relative pl-10">
              <span
                aria-hidden="true"
                className="absolute top-8 left-0 flex size-[15px] items-center justify-center rounded-full border border-brand-soft bg-background"
              >
                <span
                  className={`size-1.5 rounded-full ${index === 0 ? "bg-teal" : "bg-brand-soft"}`}
                />
              </span>
              <Reveal delay={index * 80}>
                <article className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft hover:shadow-lift sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-medium tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        <span className="font-medium text-brand-text">{item.company}</span>
                        <span aria-hidden="true" className="mx-2 text-border">
                          /
                        </span>
                        {item.type}
                      </p>
                    </div>
                    <p className="eyebrow shrink-0 pt-1.5 text-muted-foreground">{item.duration}</p>
                  </div>
                  <p className="mt-5 text-[0.95rem] text-muted-foreground">{item.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag, tagIndex) => (
                      <li key={`${tag}-${tagIndex}`}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
