import type { ReactNode } from "react";
import { useInView } from "../../lib/hooks";

type RevealVariant = "up" | "down" | "left" | "right" | "scale";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-visible={inView}
      data-variant={variant}
      style={{ transitionDelay: `${Math.min(delay, 180)}ms` }}
    >
      {children}
    </div>
  );
}
