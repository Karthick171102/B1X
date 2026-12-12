type TargetRingsProps = {
  className?: string;
  strokeOpacity?: number;
  accent?: boolean;
};

export function TargetRings({
  className = "",
  strokeOpacity = 0.14,
  accent = false,
}: TargetRingsProps) {
  return (
    <svg
      viewBox="0 0 800 800"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeOpacity={strokeOpacity}>
        <circle cx="400" cy="400" r="398" />
        <circle cx="400" cy="400" r="340" />
        <circle cx="400" cy="400" r="282" />
        <circle cx="400" cy="400" r="224" />
        <circle cx="400" cy="400" r="166" />
        <circle cx="400" cy="400" r="108" />
        <circle cx="400" cy="400" r="50" />
        <path d="M400 0v118M400 682v118M0 400h118M682 400h118" />
        <path d="M400 364v72M364 400h72" strokeOpacity={0.5} />
      </g>
      <g stroke="currentColor" strokeOpacity={strokeOpacity * 0.9}>
        {Array.from({ length: 72 }).map((_, i) => {
          const angle = (i * 360) / 72;
          const inner = i % 6 === 0 ? 366 : 380;
          return (
            <line
              key={angle}
              x1={400 + inner * Math.cos((angle * Math.PI) / 180)}
              y1={400 + inner * Math.sin((angle * Math.PI) / 180)}
              x2={400 + 396 * Math.cos((angle * Math.PI) / 180)}
              y2={400 + 396 * Math.sin((angle * Math.PI) / 180)}
            />
          );
        })}
      </g>
      {accent && (
        <circle
          cx="400"
          cy="400"
          r="16"
          fill="#1C8CE7"
          fillOpacity="0.9"
        />
      )}
    </svg>
  );
}

export function CornerTicks({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 12V0h12M28 0h12v12M40 28v12H28M12 40H0V28" stroke="currentColor" />
    </svg>
  );
}
