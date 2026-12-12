import { cn } from "../../lib/utils";
import { usePrefersReducedMotion } from "../../lib/hooks";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
}

export function BorderBeam({
  className,
  size = 120,
  duration = 8,
  delay = 0,
  colorFrom = "#6cb9f6",
  colorTo = "#1c8ce7",
  borderWidth = 1.5,
}: BorderBeamProps) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border-transparent",
        className,
      )}
      style={
        {
          borderWidth: `${borderWidth}px`,
          maskImage:
            "linear-gradient(transparent,transparent),linear-gradient(#000,#000)",
          maskComposite: "intersect",
          WebkitMaskImage:
            "linear-gradient(transparent,transparent),linear-gradient(#000,#000)",
          WebkitMaskComposite: "source-in",
          maskClip: "padding-box,border-box",
          WebkitMaskClip: "padding-box,border-box",
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div
        className="absolute aspect-square"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          animation: `border-beam ${duration}s linear infinite`,
          animationDelay: `${-delay}s`,
        } as React.CSSProperties}
      />
    </div>
  );
}
