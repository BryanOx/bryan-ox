import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  heading: string;
  intro?: string;
  children: ReactNode;
}

/** A titled page section with consistent spacing and heading styles. */
export function Section({ id, heading, intro, children }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <h2
        id={headingId}
        className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        {heading}
      </h2>
      {intro ? <p className="mt-3 max-w-2xl text-muted">{intro}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}
