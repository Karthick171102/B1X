import createGlobe, { type COBEOptions } from "cobe";
import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";
import { usePrefersReducedMotion } from "../../lib/hooks";

type GlobeOptions = COBEOptions & {
  onRender: (state: Record<string, number>) => void;
};

const GLOBE_CONFIG: Omit<GlobeOptions, "width" | "height" | "onRender"> = {
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.18,
  dark: 1,
  diffuse: 1.2,
  mapSamples: 16000,
  mapBrightness: 1.8,
  baseColor: [0.22, 0.27, 0.33],
  markerColor: [0.11, 0.55, 0.91],
  glowColor: [0.08, 0.16, 0.26],
  markers: [
    { location: [13.0827, 80.2707], size: 0.1 }, // Chennai
    { location: [28.6139, 77.209], size: 0.07 }, // Delhi
    { location: [19.076, 72.8777], size: 0.07 }, // Mumbai
    { location: [12.9716, 77.5946], size: 0.06 }, // Bengaluru
    { location: [22.5726, 88.3639], size: 0.05 }, // Kolkata
    { location: [17.385, 78.4867], size: 0.05 }, // Hyderabad
  ],
};

export function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerMovement = useRef(0);
  // Center on India / Chennai
  const phiRef = useRef(1.8);
  const widthRef = useRef(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let phi = phiRef.current;
    let width = 0;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
        widthRef.current = width;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvasRef.current!, {
      ...GLOBE_CONFIG,
      width: width * 2,
      height: width * 2,
      onRender: (state: Record<string, number>) => {
        if (!pointerInteracting.current && !reduced) phi += 0.003;
        // Gentle oscillation around India/Chennai (no full-world drift).
        const base = phiRef.current + Math.sin(phi * 0.8) * 0.22;
        state.phi = base + pointerMovement.current;
        state.theta = 0.18;
        state.width = width * 2;
        state.height = width * 2;
      },
    } as unknown as COBEOptions);

    setTimeout(() => {
      if (canvasRef.current) canvasRef.current.style.opacity = "1";
    }, 0);

    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  return (
    <div
      className={cn(
        "absolute inset-0 mx-auto aspect-square w-full max-w-[520px]",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        className="size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]"
        style={{ width: "100%", height: "100%", cursor: "grab" }}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - pointerMovement.current;
          if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerMovement.current = delta / 200;
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current;
            pointerMovement.current = delta / 100;
          }
        }}
      />
    </div>
  );
}
