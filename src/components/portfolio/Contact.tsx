import { ArrowUpRight, Mail } from "lucide-react";

import { profile } from "@/data/profile";

import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";

export function Contact() {
  const { contact, email } = profile;
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border/70 bg-surface"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-14 shadow-soft sm:px-12 sm:py-20 lg:px-20 lg:py-24">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              fill="none"
              className="pointer-events-none absolute -top-24 -right-24 size-[26rem] opacity-70"
            >
              <circle cx="200" cy="200" r="190" className="stroke-border" strokeWidth="1" />
              <circle cx="200" cy="200" r="140" className="stroke-brand-soft" strokeWidth="1" />
              <circle cx="200" cy="200" r="90" className="fill-brand-soft/20" />
              <circle cx="66" cy="66" r="5" className="fill-teal" />
            </svg>

            <div className="relative max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-brand-text">
                <span className="tabular-nums text-muted-foreground">09</span>
                <span aria-hidden="true" className="h-px w-8 bg-border" />
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
              >
                {contact.heading}
              </h2>
              <p className="mt-6 text-base text-muted-foreground sm:text-lg">{contact.message}</p>

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="group mt-10 inline-flex max-w-full items-center gap-3 border-b border-border pb-2 font-display text-xl tracking-tight transition-colors duration-200 hover:border-teal hover:text-teal sm:text-2xl"
                >
                  <Mail className="size-5 shrink-0 text-teal" aria-hidden="true" />
                  <span className="truncate">{email}</span>
                </a>
              )}

              <div className="mt-10 flex flex-wrap items-center gap-4">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0"
                  >
                    Send a message
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
                <SocialLinks />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
