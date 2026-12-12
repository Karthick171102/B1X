import React, { forwardRef, memo } from "react";
import { LiquidMetal as LiquidMetalShader } from "@paper-design/shaders-react";
import { cn } from "../../lib/utils";

export interface LiquidMetalProps {
  /** Base background color of the liquid metal */
  colorBack?: string;
  /** Tint/highlight color for the chrome effect */
  colorTint?: string;
  /** Animation speed (0.1 - 2.0 recommended) */
  speed?: number;
  /** Pattern complexity/repetition (1 - 10) */
  repetition?: number;
  /** Wave distortion amount (0 - 1) */
  distortion?: number;
  /** Texture scale */
  scale?: number;
  /** Additional CSS classes */
  className?: string;
  /** Inline styles */
  style?: React.CSSProperties;
}

export const LiquidMetal = memo(function LiquidMetal({
  colorBack = "#aaaaac",
  colorTint = "#ffffff",
  speed = 0.5,
  repetition = 4,
  distortion = 0.1,
  scale = 1,
  className,
  style,
}: LiquidMetalProps) {
  return (
    <div
      className={cn("absolute inset-0 z-0 overflow-hidden", className)}
      style={style}
      aria-hidden="true"
    >
      <LiquidMetalShader
        colorBack={colorBack}
        colorTint={colorTint}
        speed={speed}
        repetition={repetition}
        distortion={distortion}
        softness={0}
        shiftRed={0.3}
        shiftBlue={-0.3}
        angle={45}
        shape="none"
        scale={scale}
        fit="cover"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
});

LiquidMetal.displayName = "LiquidMetal";

type SharedProps = {
  /** Button content */
  children: React.ReactNode;
  /** Optional icon displayed on the left */
  icon?: React.ReactNode;
  /** Border width in pixels */
  borderWidth?: number;
  /** Configuration for the LiquidMetal shader */
  metalConfig?: Omit<LiquidMetalProps, "className" | "style">;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  className?: string;
};

export interface LiquidMetalButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    SharedProps {}

const sizeStyles = {
  sm: "min-h-11 py-2 pl-2 pr-5 gap-2.5 text-[0.6875rem]",
  md: "min-h-11 py-3 pl-3 pr-8 gap-4 text-sm",
  lg: "min-h-12 py-4 pl-4 pr-10 gap-6 text-base",
} as const;

const iconSizes = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
} as const;

function LiquidMetalInner({
  children,
  icon,
  borderWidth = 4,
  metalConfig,
  size = "md",
}: SharedProps) {
  return (
    <div
      className="relative overflow-hidden rounded-sm shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)]"
      style={{ padding: borderWidth }}
    >
      <LiquidMetal
        colorBack={metalConfig?.colorBack ?? "#888888"}
        colorTint={metalConfig?.colorTint ?? "#ffffff"}
        speed={metalConfig?.speed ?? 0.4}
        repetition={metalConfig?.repetition ?? 4}
        distortion={metalConfig?.distortion ?? 0.15}
        scale={metalConfig?.scale ?? 1}
        className="absolute inset-0 z-0 rounded-sm"
      />

      <div
        className={cn(
          "relative z-10 flex items-center rounded-[2px]",
          "bg-white text-neutral-900",
          "transition-colors duration-200",
          "group-hover:bg-neutral-50",
          sizeStyles[size],
        )}
      >
        {icon && (
          <div
            className={cn(
              "flex items-center justify-center rounded-[2px]",
              "bg-neutral-100 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]",
              iconSizes[size],
            )}
          >
            <span className="text-neutral-700">{icon}</span>
          </div>
        )}
        <span className="font-semibold uppercase tracking-[0.1em]">{children}</span>
      </div>
    </div>
  );
}

export const LiquidMetalButton = forwardRef<
  HTMLButtonElement,
  LiquidMetalButtonProps
>(
  (
    {
      children,
      icon,
      borderWidth = 4,
      metalConfig,
      size = "md",
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "group relative cursor-pointer border-none bg-transparent p-0 outline-none transition-transform active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      >
        <LiquidMetalInner
          icon={icon}
          borderWidth={borderWidth}
          metalConfig={metalConfig}
          size={size}
        >
          {children}
        </LiquidMetalInner>
      </button>
    );
  },
);

LiquidMetalButton.displayName = "LiquidMetalButton";

export interface LiquidMetalAnchorProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children">,
    SharedProps {}

export const LiquidMetalAnchor = forwardRef<
  HTMLAnchorElement,
  LiquidMetalAnchorProps
>(
  (
    {
      children,
      icon,
      borderWidth = 4,
      metalConfig,
      size = "md",
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <a
        ref={ref}
        className={cn(
          "group relative inline-flex cursor-pointer border-none bg-transparent p-0 no-underline outline-none transition-transform active:scale-[0.98]",
          className,
        )}
        {...props}
      >
        <LiquidMetalInner
          icon={icon}
          borderWidth={borderWidth}
          metalConfig={metalConfig}
          size={size}
        >
          {children}
        </LiquidMetalInner>
      </a>
    );
  },
);

LiquidMetalAnchor.displayName = "LiquidMetalAnchor";

export default LiquidMetalButton;
