import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

import { profile } from "@/data/profile";

import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 pt-32 pb-24 sm:pt-40 lg:min-h-[min(100svh,54rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20 lg:px-8 lg:pt-28 lg:pb-20">
        <div className="min-w-0">
          {profile.status ? (
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-detail text-xs font-medium text-muted-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full rounded-full bg-teal opacity-40 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-teal" />
                </span>
                {profile.status}
              </p>
            </Reveal>
          ) : null}

          <Reveal delay={80}>
            <p className="eyebrow mt-10 text-brand-text">Hello, I'm</p>
            <h1
              id="home-heading"
              className="mt-4 font-display text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 font-display text-xl tracking-tight text-muted-foreground sm:text-2xl">
              {profile.role}
            </p>
            <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0"
              >
                Explore My Work
                <ArrowDown
                  className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/60 hover:text-teal active:translate-y-0"
              >
                Get in Touch
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Mayurkumar_Borse_Resume.pdf`}
                download="Mayurkumar_Borse_Resume.pdf"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/60 hover:text-teal active:translate-y-0"
              >
                Download Resume
                <Download className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <span className="eyebrow text-muted-foreground">Find me on</span>
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              <SocialLinks />
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="min-w-0 pb-6 lg:pb-0">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
