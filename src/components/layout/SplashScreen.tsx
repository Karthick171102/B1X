import { useEffect, useState } from "react";
import Aurora from "../ui/Aurora";
import { Logo } from "../ui/Logo";
import { usePrefersReducedMotion } from "../../lib/hooks";

type SplashScreenProps = {
  onDone: () => void;
};

export function SplashScreen({ onDone }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let frame = 0;
    let current = 0;
    let done = false;

    const tick = () => {
      // ease towards 100, faster at start, slower near end
      const remaining = 100 - current;
      const step = Math.max(0.35, remaining * 0.045);
      current = Math.min(100, current + step);
      setProgress(current);

      if (current >= 99.8) {
        current = 100;
        setProgress(100);
        if (!done) {
          done = true;
          window.setTimeout(() => setLeaving(true), reduced ? 0 : 250);
          window.setTimeout(onDone, reduced ? 0 : 1050);
        }
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    // small delay so the aurora paints first
    const start = window.setTimeout(() => {
      frame = window.requestAnimationFrame(tick);
    }, 120);

    return () => {
      window.clearTimeout(start);
      window.cancelAnimationFrame(frame);
    };
  }, [onDone, reduced]);

  return (
    <div
      className="fixed inset-0 z-[120] overflow-hidden bg-[#05080d]"
      style={{
        transform: leaving ? "translateY(-100%)" : "translateY(0%)",
        transition: reduced
          ? "none"
          : "transform 800ms cubic-bezier(0.76, 0, 0.24, 1)",
      }}
      aria-label="Loading B1X"
      role="status"
    >
      <div className="absolute inset-0">
        <Aurora
          colorStops={["#1c8ce7", "#6cb9f6", "#0d5c9c"]}
          amplitude={1}
          blend={0.55}
          height={0.45}
          speed={1}
          glow={0.7}
          scale={1}
          brightness={1}
          layers={2}
          direction="top"
          opacity={1}
          mouseInteraction={!reduced}
          intro
          lightMode={false}
        />
      </div>

      {/* soft vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(5,8,13,0.18),rgba(5,8,13,0.72))]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05080d] to-transparent"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6">
        <div className="flex flex-col items-center">
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-[#a2b0be]">
            B1X Shooting
          </p>
          <div className="mt-6">
            <Logo className="h-12 sm:h-14" />
          </div>
          <p className="mt-5 font-display text-[clamp(1.5rem,3.5vw,2.5rem)] font-medium uppercase leading-none tracking-[0.08em] text-[#f1f6fb]/90">
            Track. Compete. Improve.
          </p>
        </div>

        <div className="absolute bottom-12 left-1/2 w-full max-w-[260px] -translate-x-1/2 sm:bottom-16">
          <div className="flex items-end justify-between gap-4">
            <span className="text-[0.5625rem] font-medium uppercase tracking-[0.2em] text-[#7e8b96]">
              Loading
            </span>
            <span className="font-display text-2xl font-semibold leading-none tracking-wide text-[#f1f6fb] tnum">
              {Math.round(progress)}
              <span className="text-[#6cb9f6]">%</span>
            </span>
          </div>
          <div className="mt-3 h-px w-full overflow-hidden bg-white/10" aria-hidden="true">
            <div
              className="h-full bg-gradient-to-r from-[#0d5c9c] via-[#1c8ce7] to-[#6cb9f6]"
              style={{
                width: `${progress}%`,
                transition: reduced ? "none" : "width 120ms linear",
              }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[0.5rem] uppercase tracking-[0.16em] text-[#7e8b96]">
            <span>Range ready</span>
            <span>{progress >= 100 ? "Entering" : "Preparing"}</span>
          </div>
        </div>
      </div>

      {/* shutter edge / shadow for depth */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/30 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
