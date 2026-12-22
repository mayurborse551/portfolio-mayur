import { ArrowUpRight, Award } from "lucide-react";

import { certifications } from "@/data/certifications";

import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { SmartLink } from "./SmartLink";

/** Initials of the organisation, used as a neutral monogram instead of a logo. */
function monogram(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

export function Certifications() {
  return (
    <Section id="certifications" tone="surface">
      <SectionHeading
        id="certifications"
        index="05"
        label="Certifications"
        title="Courses & credentials."
        description="Professional learning and credential highlights."
      />

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((item, index) => (
          <li key={item.id}>
            <Reveal delay={(index % 3) * 80} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft hover:shadow-lift sm:p-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.18] bg-brand-soft transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-xl border border-border bg-surface font-display text-sm font-semibold tracking-wide text-brand-text"
                  >
                    {monogram(item.organisation)}
                  </span>
                  <Award className="size-5 text-brand-soft" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-lg font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.organisation}</p>

                {(item.issued || item.credentialId || item.status) && (
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border/70 pt-5 text-sm">
                    {item.issued && (
                      <div className="min-w-0">
                        <dt className="eyebrow text-muted-foreground">Issued</dt>
                        <dd className="mt-1.5 truncate">{item.issued}</dd>
                      </div>
                    )}
                    {item.status && (
                      <div className="min-w-0">
                        <dt className="eyebrow text-muted-foreground">Status</dt>
                        <dd className="mt-1.5 truncate">{item.status}</dd>
                      </div>
                    )}
                    {item.credentialId && (
                      <div className="min-w-0">
                        <dt className="eyebrow text-muted-foreground">Credential</dt>
                        <dd className="mt-1.5 truncate">{item.credentialId}</dd>
                      </div>
                    )}
                  </dl>
                )}

                {item.url && (
                  <SmartLink
                    href={item.url}
                    className="group/link mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-foreground transition-colors duration-200 hover:text-teal"
                  >
                    View Credential
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </SmartLink>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
