/** Portrait presentation for the hero. */
export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
    >
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
        <img
          src={`${import.meta.env.BASE_URL}mayur-borse-portrait.png`}
          alt="Mayur Borse – Developer Portrait"
          width="915"
          height="768"
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover object-[50%_36%]"
        />
      </div>

      <div className="float-slow absolute -bottom-5 -left-3 w-44 rounded-2xl border border-border bg-surface p-4 shadow-lift sm:-left-6">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-teal" />
        </div>
        <div className="mt-4 space-y-2">
          <span className="block h-1.5 w-4/5 rounded-full bg-brand-soft/70" />
          <span className="block h-1.5 w-3/5 rounded-full bg-border" />
          <span className="block h-1.5 w-2/3 rounded-full bg-border" />
        </div>
      </div>
    </div>
  );
}
