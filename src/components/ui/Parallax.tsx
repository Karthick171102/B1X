import type { ReactNode } from "react";
import { useParallax } from "../../lib/hooks";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Positive values drift down as the element travels up the viewport. */
  speed?: number;
};

export function Parallax({ children, className = "", speed = 0.06 }: ParallaxProps) {
  const ref = useParallax<HTMLDivElement>(speed);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
