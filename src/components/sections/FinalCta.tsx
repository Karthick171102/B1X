import { useEffect, useRef, useState, type FormEvent } from "react";
import { StoreBadges } from "../ui/StoreBadges";
import { Parallax } from "../ui/Parallax";
import { Reveal } from "../ui/Reveal";
import { TargetRings } from "../ui/TargetRings";
import { ArrowRight, Check, Lock, Mail } from "../ui/Icons";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(value: string) {
  if (!value.trim()) return "Enter your email address.";
  if (!EMAIL_PATTERN.test(value.trim())) {
    return "Enter a valid email address, like name@example.com.";
  }
  return "";
}

export function FinalCta() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const message = validateEmail(email);

    if (message) {
      setError(message);
      inputRef.current?.focus();
      return;
    }

    setError("");
    setStatus("submitting");
    timerRef.current = window.setTimeout(() => {
      setStatus("success");
    }, 750);
  };

  const handleChange = (value: string) => {
    setEmail(value);
    if (touched) setError(validateEmail(value));
  };

  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="relative overflow-hidden border-t border-line bg-ink py-20 sm:py-24 lg:py-32"
    >
      <Parallax
        speed={0.04}
        className="pointer-events-none absolute -right-[20%] top-[16%] w-[68%] opacity-[0.05]"
      >
        <TargetRings className="h-auto w-full" strokeOpacity={1} accent />
      </Parallax>
      <Parallax
        speed={0.07}
        className="pointer-events-none absolute -left-32 top-1/4"
      >
        <div
          className="glow-drift h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(28,140,231,0.10)_0%,rgba(28,140,231,0.04)_45%,transparent_72%)]"
          aria-hidden="true"
        />
      </Parallax>

      <div className="shell relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-7" variant="left">
            <div className="mb-6 flex items-center gap-3 sm:gap-4">
              <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-accent">
                05
              </span>
              <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
              <span className="eyebrow">Get the app</span>
            </div>

            <h2 id="download-title" className="display-lg max-w-[14ch] text-paper">
              Ready to train smarter?
            </h2>

            <p className="lead mt-6 max-w-lg">
              Download B1X, log your next series, and give every range day
              somewhere to go. Free to start, built for the way India shoots.
            </p>

            <div className="mt-8">
              <StoreBadges />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.6875rem] text-faint">
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-accent" />
                Free plan, forever
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-accent" />
                Works offline
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-accent" />
                iOS 16+ · Android 11+
              </span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" variant="right" delay={90}>
            <div className="relative overflow-hidden rounded-sm border border-line bg-surface p-6 sm:p-7">
              <span
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ink text-accent">
                    <Mail size={15} />
                  </span>
                  <div>
                    <p className="text-[0.6875rem] font-medium uppercase tracking-[0.13em] text-paper">
                      Get the download link
                    </p>
                    <p className="mt-0.5 text-[0.625rem] text-faint">
                      One email. Both stores.
                    </p>
                  </div>
                </div>
                <Lock size={15} className="text-faint" />
              </div>

              {status === "success" ? (
                <div className="mt-6" role="status" aria-live="polite">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent-soft">
                    <Check size={20} />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-paper">
                    Check your inbox
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    We sent the B1X download link to{" "}
                    <span className="text-paper-dim">{email.trim()}</span>. It
                    should arrive within a minute.
                  </p>
                  <p className="mt-3 text-[0.6875rem] leading-relaxed text-faint">
                    Nothing yet? Check spam, or write to{" "}
                    <a
                      href="mailto:support@b1xshooting.com"
                      className="accent-underline text-paper-dim"
                    >
                      support@b1xshooting.com
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setEmail("");
                      setTouched(false);
                      setError("");
                    }}
                    className="btn btn-secondary mt-5 w-full"
                  >
                    Send to another email
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="mt-5">
                  <label
                    htmlFor="download-email"
                    className="block text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted"
                  >
                    Email address
                  </label>
                  <input
                    ref={inputRef}
                    id="download-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => handleChange(event.target.value)}
                    onBlur={() => {
                      setTouched(true);
                      setError(validateEmail(email));
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                      error ? "download-email-error" : "download-email-help"
                    }
                    className="field mt-2"
                  />
                  {error ? (
                    <p
                      id="download-email-error"
                      className="mt-2 text-[0.6875rem] leading-relaxed text-danger"
                      role="alert"
                    >
                      {error}
                    </p>
                  ) : (
                    <p
                      id="download-email-help"
                      className="mt-2 text-[0.625rem] leading-relaxed text-faint"
                    >
                      We'll send a link for both iOS and Android. No spam, ever.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn btn-primary btn-sheen mt-4 w-full"
                  >
                    {status === "submitting" ? (
                      <>
                        <span
                          className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink"
                          aria-hidden="true"
                        />
                        Sending link…
                      </>
                    ) : (
                      <>
                        Email me the app link
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-[0.625rem] leading-relaxed text-faint">
                    By continuing you agree to our{" "}
                    <a
                      href="https://b1xshooting.com/legal/privacy"
                      className="accent-underline text-muted"
                    >
                      privacy policy
                    </a>
                    . Unsubscribe in one click.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
