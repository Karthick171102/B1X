import { useEffect, useRef } from "react";

export type AuroraProps = {
  colorStops?: [string, string, string];
  amplitude?: number;
  blend?: number;
  height?: number;
  speed?: number;
  glow?: number;
  scale?: number;
  brightness?: number;
  layers?: number;
  direction?: "top" | "bottom";
  opacity?: number;
  mouseInteraction?: boolean;
  intro?: boolean;
  lightMode?: boolean;
  className?: string;
};

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const v = parseInt(full, 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function noise2(x: number, y: number) {
  // simple smooth value noise
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const h = (n: number) => {
    const s = Math.sin(n) * 43758.5453123;
    return s - Math.floor(s);
  };
  const n00 = h(ix + iy * 57.0);
  const n10 = h(ix + 1 + iy * 57.0);
  const n01 = h(ix + (iy + 1) * 57.0);
  const n11 = h(ix + 1 + (iy + 1) * 57.0);
  const a = mix(n00, n10, sx);
  const b = mix(n01, n11, sx);
  return mix(a, b, sy);
}

function fbm(x: number, y: number) {
  let v = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    v += amp * noise2(x * freq, y * freq);
    freq *= 2;
    amp *= 0.55;
  }
  return v;
}

export default function Aurora({
  colorStops = ["#5227FF", "#7cff67", "#5227FF"],
  amplitude = 1,
  blend = 0.5,
  speed = 1,
  opacity = 1,
  className = "",
}: AuroraProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const colors = colorStops.map(hexToRgb);
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const t = ((now - start) / 1000) * speed * 0.35;
      const w = container.offsetWidth;
      const h = container.offsetHeight;

      ctx.clearRect(0, 0, w, h);

      // base glow
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.35, 0, w * 0.5, h * 0.4, w * 0.7);
      bg.addColorStop(0, `rgba(${colors[1][0]},${colors[1][1]},${colors[1][2]},0.10)`);
      bg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const bands = 5;
      for (let b = 0; b < bands; b++) {
        const p = b / (bands - 1);
        const cA = p < 0.5 ? colors[0] : colors[1];
        const cB = p < 0.5 ? colors[1] : colors[2];
        const local = p < 0.5 ? p / 0.5 : (p - 0.5) / 0.5;
        const r = Math.round(mix(cA[0], cB[0], local));
        const g = Math.round(mix(cA[1], cB[1], local));
        const bl = Math.round(mix(cA[2], cB[2], local));

        const yBase = h * (0.22 + p * 0.18);
        const thickness = h * (0.10 + blend * 0.08);

        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const nx = (x / w) * 2.2;
          const wave =
            fbm(nx * (0.8 + p * 0.3) + t * 0.6 + b * 1.7, t * 0.5 + b * 0.9) - 0.5;
          const wave2 =
            Math.sin(nx * 2.2 + t * 1.1 + b) * 0.18 +
            Math.sin(nx * 3.8 - t * 0.8 + b * 0.5) * 0.1;
          const y = yBase + (wave * 2 + wave2) * h * 0.14 * amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = w; x >= 0; x -= 8) {
          const nx = (x / w) * 2.2;
          const wave =
            fbm(nx * (0.8 + p * 0.3) + t * 0.6 + b * 1.7, t * 0.5 + b * 0.9) - 0.5;
          const wave2 =
            Math.sin(nx * 2.2 + t * 1.1 + b) * 0.18 +
            Math.sin(nx * 3.8 - t * 0.8 + b * 0.5) * 0.1;
          const y = yBase + thickness + (wave * 2 + wave2) * h * 0.12 * amplitude;
          ctx.lineTo(x, y);
        }
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, yBase - thickness, 0, yBase + thickness * 2);
        const alpha = 0.18 - p * 0.015;
        grad.addColorStop(0, `rgba(${r},${g},${bl},0)`);
        grad.addColorStop(0.35, `rgba(${r},${g},${bl},${alpha})`);
        grad.addColorStop(0.5, `rgba(${r},${g},${bl},${alpha * 1.5})`);
        grad.addColorStop(0.65, `rgba(${r},${g},${bl},${alpha})`);
        grad.addColorStop(1, `rgba(${r},${g},${bl},0)`);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // top soft haze
      const haze = ctx.createLinearGradient(0, 0, 0, h * 0.55);
      haze.addColorStop(0, `rgba(${colors[0][0]},${colors[0][1]},${colors[0][2]},0.10)`);
      haze.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, w, h * 0.55);
    };

    window.addEventListener("resize", resize);
    resize();
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, [colorStops, amplitude, blend, speed]);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} style={{ opacity }} />;
}
