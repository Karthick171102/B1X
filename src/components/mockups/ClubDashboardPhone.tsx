import { useEffect, useState } from "react";
import {
  useInView,
  usePrefersReducedMotion,
  useTilt,
} from "../../lib/hooks";

type DashboardView = {
  booked: number;
  total: number;
  revenue: string;
  ranges: Array<{ name: string; booked: number; total: number }>;
  checkins: Array<{ name: string; initials: string; time: string }>;
};

const VIEWS: Record<"today" | "week", DashboardView> = {
  today: {
    booked: 46,
    total: 64,
    revenue: "₹18,400",
    ranges: [
      { name: "10m Air Range", booked: 16, total: 24 },
      { name: "25m Pistol Range", booked: 18, total: 24 },
      { name: "Trap Field", booked: 12, total: 16 },
    ],
    checkins: [
      { name: "Aarav Sethi", initials: "AS", time: "06:42" },
      { name: "Meera Kulkarni", initials: "MK", time: "07:05" },
    ],
  },
  week: {
    booked: 312,
    total: 448,
    revenue: "₹1,24,600",
    ranges: [
      { name: "10m Air Range", booked: 118, total: 168 },
      { name: "25m Pistol Range", booked: 124, total: 168 },
      { name: "Trap Field", booked: 70, total: 112 },
    ],
    checkins: [
      { name: "Rohan Bhatia", initials: "RB", time: "Mon 06:20" },
      { name: "Ishita Raj", initials: "IR", time: "Mon 06:55" },
    ],
  },
};

function StatusBar() {
  return (
    <div
      className="flex items-center justify-between px-1 text-[9px] font-medium text-paper/75"
      aria-hidden="true"
    >
      <span className="tnum tracking-wide">9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="12" height="9" viewBox="0 0 12 9" fill="currentColor">
          <rect x="0" y="6" width="2" height="3" rx="0.5" opacity=".5" />
          <rect x="3.3" y="4.5" width="2" height="4.5" rx="0.5" opacity=".7" />
          <rect x="6.6" y="2.5" width="2" height="6.5" rx="0.5" opacity=".9" />
          <rect x="9.9" y="0" width="2" height="9" rx="0.5" />
        </svg>
        <svg
          width="12"
          height="9"
          viewBox="0 0 12 9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M1 3.2a8 8 0 0 1 10 0M2.8 5.2a5.4 5.4 0 0 1 6.4 0M4.7 7.1a2.6 2.6 0 0 1 2.6 0" />
          <circle cx="6" cy="8.2" r=".6" fill="currentColor" stroke="none" />
        </svg>
        <span className="flex h-[8px] w-[15px] items-center rounded-[2px] border border-paper/45 p-[1px]">
          <span className="block h-full w-2/3 rounded-[1px] bg-paper/80" />
        </span>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="mt-3 flex-1" aria-hidden="true">
      <div className="flex items-center gap-2.5">
        <div className="skeleton h-9 w-9 rounded-full" />
        <div className="space-y-1.5">
          <div className="skeleton h-2.5 w-28" />
          <div className="skeleton h-1.5 w-16" />
        </div>
        <div className="skeleton ml-auto h-8 w-8 rounded-full" />
      </div>
      <div className="skeleton mt-4 h-11 w-full rounded-full" />
      <div className="skeleton mt-3 h-[108px] w-full" />
      <div className="skeleton mt-2.5 h-[58px] w-full" />
      <div className="mt-3 space-y-2">
        <div className="skeleton h-2 w-24" />
        <div className="skeleton h-10 w-full" />
        <div className="skeleton h-10 w-full" />
        <div className="skeleton h-10 w-full" />
      </div>
      <div className="mt-3 space-y-2">
        <div className="skeleton h-2 w-20" />
        <div className="skeleton h-9 w-full" />
        <div className="skeleton h-9 w-full" />
      </div>
      <p className="sr-only" role="status">
        Loading club dashboard preview
      </p>
    </div>
  );
}

export function ClubDashboardPhone() {
  const [view, setView] = useState<"today" | "week">("today");
  const [live, setLive] = useState(true);
  const [loading, setLoading] = useState(true);
  const reduced = usePrefersReducedMotion();
  const [wrapperRef, inView] = useInView<HTMLDivElement>({
    rootMargin: "0px 0px -5% 0px",
  });
  const tiltRef = useTilt<HTMLDivElement>(4.5);

  useEffect(() => {
    if (!inView) return;
    const timer = window.setTimeout(
      () => setLoading(false),
      reduced ? 250 : 850,
    );
    return () => window.clearTimeout(timer);
  }, [inView, reduced]);

  const data = VIEWS[view];
  const utilisation = data.booked / data.total;
  const circumference = 2 * Math.PI * 30;

  return (
    <div
      ref={wrapperRef}
      className="tilt-wrap relative mx-auto w-full max-w-[326px]"
    >
      <div
        className="pointer-events-none absolute inset-x-6 top-10 bottom-10 rounded-[50%] bg-[radial-gradient(circle,rgba(28,140,231,0.1),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />
      <div ref={tiltRef} className="tilt relative">
        <div className="phone-shell">
          <div className="phone-screen">
            <div className="phone-notch" />
            <div
              className="flex min-h-[636px] flex-col px-4 pb-4 pt-3"
              aria-busy={loading}
            >
              <div className="pt-6">
                <StatusBar />
              </div>

              {loading ? (
                <DashboardSkeleton />
              ) : (
                <>
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/25 bg-accent/10 font-display text-xs font-semibold uppercase tracking-wide text-accent-soft">
                      DR
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-[0.95rem] font-medium uppercase leading-none tracking-wide text-paper">
                        Delhi Rifle Academy
                      </p>
                      <p className="mt-1 text-[8px] uppercase tracking-[0.14em] text-faint">
                        B1X Clubs · Admin
                      </p>
                    </div>
                    <span
                      className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted"
                      aria-hidden="true"
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      >
                        <path d="M18 8a6 6 0 0 0-12 0c0 7-2 8-2 8h16s-2-1-2-8" />
                        <path d="M10.3 20a2 2 0 0 0 3.4 0" />
                      </svg>
                    </span>
                  </div>

                  <div
                    className="mt-3 grid grid-cols-2 gap-[3px] rounded-full border border-line bg-paper/[0.025] p-[3px]"
                    role="group"
                    aria-label="Dashboard period"
                  >
                    {(["today", "week"] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setView(option)}
                        aria-pressed={view === option}
                        className={`min-h-11 rounded-full text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150 ${
                          view === option
                            ? "bg-paper text-ink"
                            : "text-muted hover:text-paper"
                        }`}
                      >
                        {option === "today" ? "Today" : "This week"}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2.5 rounded-sm border border-line bg-surface p-3">
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-[88px] w-[88px] shrink-0">
                        <svg
                          viewBox="0 0 72 72"
                          className="h-full w-full -rotate-90"
                          aria-hidden="true"
                        >
                          <circle
                            cx="36"
                            cy="36"
                            r="30"
                            fill="none"
                            stroke="#2B3745"
                            strokeWidth="3"
                          />
                          <circle
                            cx="36"
                            cy="36"
                            r="30"
                            fill="none"
                            stroke="#1C8CE7"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={
                              circumference * (1 - utilisation)
                            }
                            style={{
                              transition:
                                "stroke-dashoffset 300ms cubic-bezier(0.22,1,0.36,1)",
                            }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-display text-[1.7rem] font-semibold leading-none text-paper tnum">
                            {data.booked}
                          </span>
                          <span className="mt-0.5 text-[7px] uppercase tracking-[0.1em] text-faint tnum">
                            of {data.total}
                          </span>
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[8px] font-medium uppercase tracking-[0.14em] text-muted">
                          Slots booked
                        </p>
                        <p className="mt-1 font-display text-lg font-medium uppercase leading-none text-paper">
                          {view === "today" ? "Busy morning" : "Strong week"}
                        </p>
                        <p className="mt-1.5 text-[8px] leading-relaxed text-faint">
                          {data.total - data.booked} slots still open
                        </p>
                        <p className="mt-1 text-[8px] leading-relaxed text-paper-dim">
                          Fees today{" "}
                          <span className="tnum">{data.revenue}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 rounded-sm border border-line bg-surface px-3 py-2.5">
                    <div className="flex min-h-8 items-center justify-between gap-3">
                      <div>
                        <p className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.1em] text-paper">
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                              live ? "bg-emerald-400" : "bg-faint"
                            }`}
                          />
                          Range control
                        </p>
                        <p className="mt-0.5 text-[8px] text-faint">
                          {live
                            ? "Gates open · check-in enabled"
                            : "Gates closed · bookings paused"}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={live}
                        aria-label="Range open"
                        onClick={() => setLive((value) => !value)}
                        className="flex min-h-11 min-w-11 items-center justify-end p-1"
                      >
                        <span
                          className={`relative h-6 w-11 rounded-full border transition-colors duration-200 ${
                            live
                              ? "border-accent bg-accent"
                              : "border-line-strong bg-surface-2"
                          }`}
                          aria-hidden="true"
                        >
                          <span
                            className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full transition-all duration-200 ${
                              live
                                ? "left-[22px] bg-ink"
                                : "left-[3px] bg-paper/60"
                            }`}
                          />
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.14em]">
                      <span className="text-muted">Capacity by range</span>
                      <span className="flex items-center gap-1 text-faint">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        Live
                      </span>
                    </div>
                    <div className="mt-1.5 space-y-1.5">
                      {data.ranges.map((range) => {
                        const share = Math.round(
                          (range.booked / range.total) * 100,
                        );
                        return (
                          <div
                            key={range.name}
                            className="rounded-sm border border-line bg-surface px-2.5 py-1.5"
                          >
                            <div className="flex items-center justify-between text-[8px]">
                              <span className="text-paper-dim">
                                {range.name}
                              </span>
                              <span className="text-faint tnum">
                                {range.booked}/{range.total}
                              </span>
                            </div>
                            <div className="mt-1 h-[3px] overflow-hidden rounded-full bg-paper/10">
                              <div
                                className="h-full rounded-full bg-accent/75 transition-[width] duration-300 ease-out"
                                style={{ width: `${share}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.14em]">
                      <span className="text-muted">Recent check-ins</span>
                      <span className="text-faint">Today</span>
                    </div>
                    <div className="mt-1.5 space-y-1">
                      {data.checkins.map((person) => (
                        <div
                          key={person.name}
                          className="flex items-center gap-2 rounded-sm px-1 py-1"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line bg-surface-2 text-[7px] font-semibold text-paper-dim">
                            {person.initials}
                          </span>
                          <span className="text-[8.5px] text-paper-dim">
                            {person.name}
                          </span>
                          <span className="ml-auto text-[8px] text-faint tnum">
                            {person.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-line pt-2.5 text-[8px] text-faint">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-emerald-400" />
                      All ranges synced
                    </span>
                    <span>Last sync 07:42</span>
                  </div>
                  <p className="sr-only" role="status" aria-live="polite">
                    {live
                      ? "Range is open. Check-in enabled."
                      : "Range is closed. Bookings paused."}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[0.625rem] uppercase tracking-[0.16em] text-faint"
        aria-hidden="true"
      >
        <span className="h-px w-6 bg-line-strong" />
        Live preview
        <span className="h-px w-6 bg-line-strong" />
      </div>
    </div>
  );
}
