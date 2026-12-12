import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
  size?: "lg" | "md";
};

export function SectionHeading({
  index,
  label,
  title,
  lead,
  id,
  className = "",
  size = "lg",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
        <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-accent">
          {index}
        </span>
        <span className="h-px w-7 bg-line-strong sm:w-10" aria-hidden="true" />
        <span className="eyebrow">{label}</span>
      </div>

      <h2
        id={id}
        className={`${size === "lg" ? "display-lg" : "display-md"} max-w-[18ch] text-paper`}
      >
        {title}
      </h2>

      {lead && <p className="lead mt-6 max-w-xl text-pretty">{lead}</p>}
    </div>
  );
}
