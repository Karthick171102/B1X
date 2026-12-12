import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Logo } from "../ui/Logo";
import { StoreBadges } from "../ui/StoreBadges";
import { LiquidMetalAnchor } from "../ui/LiquidMetalButton";
import {
  ArrowRight,
  Close,
  Download,
  Menu,
  Mail,
} from "../ui/Icons";
import {
  useActiveSection,
  useLockBodyScroll,
  useScrollState,
} from "../../lib/hooks";

const NAV_LINKS = [
  { id: "athletes", label: "Athletes" },
  { id: "clubs", label: "Clubs" },
  { id: "pricing", label: "Pricing" },
];

const SPY_IDS = ["athletes", "clubs", "pricing", "founding"];

const MOBILE_LINKS = [
  { id: "athletes", label: "Athletes", index: "01" },
  { id: "clubs", label: "Clubs", index: "02" },
  { id: "features", label: "How it works", index: "03" },
  { id: "pricing", label: "Pricing", index: "04" },
];

const menuDelay = (index: number) =>
  ({ "--menu-delay": `${90 + index * 45}ms` }) as CSSProperties;

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const { scrolled, progress } = useScrollState();
  const active = useActiveSection(SPY_IDS);
  const openButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    const measure = () => {
      const element = active ? linkRefs.current[active] : null;
      if (!element) {
        setPill((current) => ({ ...current, visible: false }));
        return;
      }
      setPill({
        left: element.offsetLeft,
        width: element.offsetWidth,
        visible: true,
      });
    };

    const frame = requestAnimationFrame(measure);
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;

    if (navListRef.current) observer?.observe(navListRef.current);
    window.addEventListener("resize", measure);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [active]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;

    const focusableSelector =
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ${
          scrolled
            ? "border-b border-line bg-ink"
            : "bg-gradient-to-b from-ink via-ink/75 to-transparent"
        }`}
      >
        <div
          className="absolute inset-x-0 top-0 h-[2px] bg-paper/5"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-accent to-accent-soft transition-transform duration-75 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <div
          className={`shell-wide flex items-center justify-between gap-3 transition-[height] duration-200 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center"
          >
            <Logo
              className={`transition-[height] duration-200 ${
                scrolled ? "h-9" : "h-10"
              } group-hover:-translate-y-0.5`}
            />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul ref={navListRef} className="relative flex items-center gap-1">
              <span
                className={`pointer-events-none absolute inset-y-1.5 left-0 rounded-sm border border-line/70 bg-paper/[0.055] transition-[transform,width,opacity] duration-200 ease-out ${
                  pill.visible ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  width: pill.width,
                  transform: `translateX(${pill.left}px)`,
                }}
                aria-hidden="true"
              />
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      ref={(node) => {
                        linkRefs.current[link.id] = node;
                      }}
                      href={`#${link.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`nav-link relative z-10 flex min-h-11 min-w-11 items-center justify-center px-4 text-[0.6875rem] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${
                        isActive
                          ? "text-paper"
                          : "text-muted hover:text-paper"
                      }`}
                    >
                      {link.label}
                      <span className="nav-underline" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LiquidMetalAnchor
                href="#download"
                size="sm"
                borderWidth={3}
                icon={
                  <Download
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-y-0.5"
                  />
                }
                metalConfig={{
                  colorBack: "#7f8a96",
                  colorTint: "#d7eefc",
                  speed: 0.35,
                  repetition: 4,
                  distortion: 0.12,
                }}
              >
                Download
              </LiquidMetalAnchor>
            </div>
            <div className="sm:hidden">
              <a
                href="#download"
                aria-label="Download the B1X app"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-paper/15 bg-paper text-ink transition-transform duration-200 active:translate-y-px"
              >
                <Download size={16} />
              </a>
            </div>
            <div className="lg:hidden">
              <button
                ref={openButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                className="icon-btn group"
              >
                <Menu
                  size={19}
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={dialogRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="menu-enter fixed inset-0 z-[60] flex flex-col overflow-hidden bg-ink lg:hidden"
        >
          <div
            className="range-grid pointer-events-none absolute inset-0 opacity-50"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 top-16 select-none font-display text-[15rem] font-semibold leading-none text-paper/[0.025]"
            aria-hidden="true"
          >
            B1X
          </div>

          <div className="shell-wide relative flex h-[72px] shrink-0 items-center justify-between">
            <a
              href="#top"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center"
            >
              <Logo />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="icon-btn group"
            >
              <Close
                size={19}
                className="transition-transform duration-200 group-hover:rotate-90"
              />
            </button>
          </div>

          <nav
            aria-label="Mobile primary"
            className="shell relative flex flex-1 flex-col overflow-y-auto pb-8 pt-4"
          >
            <ul className="border-t border-line">
              {MOBILE_LINKS.map((link, index) => (
                <li
                  key={link.id}
                  className="menu-link border-b border-line"
                  style={menuDelay(index)}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    aria-current={active === link.id ? "true" : undefined}
                    className="group flex min-h-[72px] items-center justify-between gap-4 py-3"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`text-[0.5625rem] font-medium tracking-[0.14em] transition-colors duration-200 ${
                          active === link.id ? "text-accent" : "text-faint"
                        }`}
                      >
                        {link.index}
                      </span>
                      <span className="font-display text-[2.15rem] font-medium uppercase leading-none tracking-wide text-paper transition-colors duration-200 group-hover:text-accent-soft">
                        {link.label}
                      </span>
                    </span>
                    <ArrowRight
                      size={18}
                      className={`shrink-0 transition-all duration-200 group-hover:translate-x-1 ${
                        active === link.id
                          ? "text-accent"
                          : "text-faint group-hover:text-paper"
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div
              className="menu-link mt-8"
              style={menuDelay(MOBILE_LINKS.length)}
            >
              <a
                href="#download"
                onClick={closeMenu}
                className="btn btn-primary btn-sheen w-full"
              >
                Download the app
                <Download size={15} />
              </a>
            </div>

            <div
              className="menu-link mt-6"
              style={menuDelay(MOBILE_LINKS.length + 1)}
            >
              <StoreBadges size="sm" />
            </div>

            <div
              className="menu-link mt-auto pt-10"
              style={menuDelay(MOBILE_LINKS.length + 2)}
            >
              <a
                href="mailto:support@b1xshooting.com"
                className="flex min-h-11 items-center gap-2 text-xs text-muted transition-colors hover:text-paper"
              >
                <Mail size={15} className="text-faint" />
                support@b1xshooting.com
              </a>
              <p className="mt-2 flex items-center gap-2 text-[0.625rem] uppercase tracking-[0.12em] text-faint">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                All systems operational
              </p>
              <p className="mt-3 text-[0.625rem] leading-relaxed text-faint">
                Questions? We reply within one working day.
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
