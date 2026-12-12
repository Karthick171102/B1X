import appStoreBadge from "../../assets/badges/app-store.svg";
import googlePlayBadge from "../../assets/badges/google-play.svg";

type StoreBadgesProps = {
  className?: string;
  size?: "sm" | "md";
};

export function StoreBadges({ className = "", size = "md" }: StoreBadgesProps) {
  const height = size === "sm" ? "h-10" : "h-12";

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${className}`}
      aria-label="Download B1X"
    >
      <a
        href="https://apps.apple.com/in/app/b1x-shooting/id0000000000"
        className="store-badge inline-flex rounded-[10px] transition-[transform,opacity,box-shadow] duration-200 hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
        aria-label="Download B1X on the App Store"
      >
        <img
          src={appStoreBadge}
          alt="Download on the App Store"
          className={`${height} w-auto`}
          width={201}
          height={59}
          loading="lazy"
          decoding="async"
        />
      </a>

      <a
        href="https://play.google.com/store/apps/details?id=com.b1x.shooting"
        className="store-badge inline-flex rounded-[10px] transition-[transform,opacity,box-shadow] duration-200 hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
        aria-label="Get B1X on Google Play"
      >
        <img
          src={googlePlayBadge}
          alt="Get it on Google Play"
          className={`${height} w-auto`}
          width={201}
          height={59}
          loading="lazy"
          decoding="async"
        />
      </a>
    </div>
  );
}
