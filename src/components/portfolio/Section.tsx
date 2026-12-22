import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  children: ReactNode;
  /** "surface" uses the secondary background to separate neighbouring sections. */
  tone?: "base" | "surface";
  className?: string;
};

export function Section({ id, children, tone = "base", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        tone === "surface" ? "border-y border-border/70 bg-surface" : "bg-background",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-32">
        {children}
      </div>
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  id,
  index,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="eyebrow flex items-center gap-3 text-brand-text">
        <span className="tabular-nums text-muted-foreground">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-border" />
        {label}
      </p>
      <h2
        id={`${id}-heading`}
        className="mt-5 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
