type ProjectVisualProps = {
  /** Position in the gallery; picks one of the abstract compositions. */
  index: number;
};

/** Abstract thumbnail drawn when a project has no image yet. */
export function ProjectVisual({ index }: ProjectVisualProps) {
  const variant = index % 3;
  const patternId = `project-grid-${index}`;
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={patternId} width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" className="stroke-border" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="400" height="250" className="fill-surface" />
      <rect width="400" height="250" fill={`url(#${patternId})`} />
      {variant === 0 ? (
        <>
          <circle
            cx="285"
            cy="130"
            r="92"
            className="fill-brand-soft/30 stroke-brand-soft"
            strokeWidth="1"
          />
          <circle cx="285" cy="130" r="52" className="stroke-brand" strokeWidth="1.2" />
          <rect
            x="52"
            y="70"
            width="150"
            height="110"
            rx="16"
            className="fill-card stroke-border"
            strokeWidth="1"
          />
          <path
            d="M74 100h70M74 122h106M74 144h84"
            className="stroke-brand-soft"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="330" cy="62" r="5" className="fill-teal" />
        </>
      ) : null}
      {variant === 1 ? (
        <>
          <rect
            x="70"
            y="52"
            width="260"
            height="146"
            rx="18"
            className="fill-card stroke-border"
            strokeWidth="1"
          />
          <path d="M70 84h260" className="stroke-border" strokeWidth="1" />
          <circle cx="92" cy="68" r="4" className="fill-border" />
          <circle cx="107" cy="68" r="4" className="fill-border" />
          <circle cx="122" cy="68" r="4" className="fill-teal" />
          <path
            d="M96 170l44-42 34 24 44-52 44 34 40-28"
            className="stroke-brand"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M96 182h208"
            className="stroke-brand-soft"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </>
      ) : null}
      {variant === 2 ? (
        <>
          <rect
            x="60"
            y="60"
            width="120"
            height="130"
            rx="16"
            className="fill-brand-soft/30 stroke-brand-soft"
            strokeWidth="1"
          />
          <rect
            x="140"
            y="88"
            width="120"
            height="130"
            rx="16"
            className="fill-card stroke-border"
            strokeWidth="1"
          />
          <rect
            x="220"
            y="44"
            width="120"
            height="130"
            rx="16"
            className="fill-card stroke-brand"
            strokeWidth="1.2"
          />
          <path
            d="M242 76h56M242 96h76M242 116h44"
            className="stroke-brand-soft"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="318" cy="150" r="5" className="fill-teal" />
        </>
      ) : null}
    </svg>
  );
}
