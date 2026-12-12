type PhoneShotProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

/**
 * Real app captures, framed in a minimal handset shell. The screenshots are
 * full-bleed 9:19.5 captures, so the frame only supplies the bezel and depth.
 */
export function PhoneShot({
  src,
  alt,
  className = "",
  priority = false,
}: PhoneShotProps) {
  return (
    <div className={`relative mx-auto max-w-[280px] ${className}`}>
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(circle,rgba(28,140,231,0.18),rgba(28,140,231,0.04)_55%,transparent_72%)] blur-xl"
        aria-hidden="true"
      />
      <div className="relative rounded-[2.35rem] border border-line-strong/70 bg-[#05070a] p-[5px] shadow-[0_38px_90px_-40px_rgba(0,0,0,0.95)]">
        <div className="relative overflow-hidden rounded-[1.95rem] bg-black">
          <img
            src={src}
            alt={alt}
            width={720}
            height={1558}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full"
          />
          <span
            className="pointer-events-none absolute inset-0 rounded-[1.95rem] ring-1 ring-inset ring-white/10"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
