import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "./ui/button";

// The same peaks and perspective as the static terrain, in a 900 × 550 view.
const peaks = [
  [510, 0.32, 257, 135, 0.29],
  [352, 0.42, 139, 115, 0.24],
  [738, 0.54, 186, 138, 0.25],
  [252, 0.76, 95, 152, 0.26],
  [592, 0.91, 70, 140, 0.22],
  [840, 0.12, 115, 145, 0.25],
];
const { sin, cos, exp } = Math;
function terrainHeight(x: number, z: number) {
  let y = 355 + z * 193;
  const ridge = x + 42 * sin(z * 8 + x * 0.008) + 12 * sin(x * 0.029 + z * 7);
  for (const [a, b, h, w, d] of peaks)
    y -= h * exp(-(((ridge - a) / w) ** 2 + ((z - b) / d) ** 2));
  return (
    y +
    (sin(x * 0.028 + z * 15) * 11 +
      sin(x * 0.058 - z * 13) * 5 +
      cos(x * 0.111 + z * 21) * 2 +
      sin(x * 0.19 + z * 35) * 1.3) *
      (0.9 + 0.4 * cos(x * 0.02 + z * 7))
  );
}

function animate(
  canvas: HTMLCanvasElement,
  hero: HTMLElement,
  ctx: CanvasRenderingContext2D,
  paused: { current: boolean },
) {
  const rows = 125,
    cols = 158;
  const mesh = Array.from({ length: rows + 1 }, (_, i) => {
    const z = i / rows;
    return Array.from({ length: cols }, (_, j) => {
      const x = (j - 5) * 6.1 + (j - 88) * z * 2;
      const y = terrainHeight(x, z);
      return {
        x,
        y,
        phase: x * 0.014 + z * 8,
        px: x,
        py: y,
        spark: Math.random() < 0.046,
      };
    });
  });
  const stars = Array.from({ length: 780 }, () => [
    Math.random() * 900,
    Math.random() * 500,
    Math.random() * 1.6,
  ]);
  const small = window.innerWidth <= 760;
  canvas.width = small ? 810 : 1536;
  canvas.height = small ? 495 : 939;
  ctx.scale(canvas.width / 900, canvas.height / 550);
  let tx = 450,
    ty = 275,
    mx = tx,
    my = ty,
    inside = false,
    strength = 0;
  function move(e: PointerEvent) {
    if (e.pointerType === "touch") return;
    const r = canvas.getBoundingClientRect();
    // Match object-fit: cover and the artwork's vertical alignment.
    const scale = Math.max(r.width / 900, r.height / 550);
    tx = (e.clientX - r.left - r.width / 2) / scale + 450;
    ty =
      (e.clientY -
        r.top +
        (550 * scale - r.height) * (window.innerWidth <= 760 ? 0 : 0.3)) /
      scale;
    if (!inside) {
      mx = tx;
      my = ty;
    }
    inside = true;
  }
  function leave() {
    inside = false;
  }
  let frame = 0,
    last = 0,
    t = 0;
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (paused.current || now - last < (inside && !small ? 15 : 32)) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    mx += (tx - mx) * (1 - exp(-12 * dt));
    my += (ty - my) * (1 - exp(-12 * dt));
    strength += (Number(inside) - strength) * (1 - exp(-5 * dt));
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, 900, 550);
    ctx.fillStyle = "#86ffdb80";
    for (const [x, y, r] of stars)
      ctx.fillRect(x + strength * (mx - 450) * 0.018, y + sin(t + x) * 2, r, r);

    // Draw front to back, hiding points behind the nearer ridges.
    ctx.lineWidth = 0.68;
    for (let i = rows; i >= 0; i--) {
      const row = mesh[i],
        front = mesh[i + 1];
      let connected = false;
      ctx.beginPath();
      for (let j = 0; j < cols; j++) {
        const p = row[j];
        const dx = p.x - mx,
          dy = p.y - my;
        const distance = dx * dx + dy * dy;
        const push = distance < 55000 ? strength * exp(-distance / 10500) : 0;
        p.px =
          p.x +
          sin(p.phase * 0.55 + t * 0.48) * 5 +
          strength * (mx - 450) * 0.032 +
          dx * push * 0.33;
        p.py =
          p.y +
          sin(p.phase - t * 0.85) * 9 +
          cos(p.x * 0.023 + t * 0.64 - i * 0.032) * 5 +
          strength * (my - 275) * 0.038 +
          push *
            (dy * 0.3 - 24 + 10 * sin(Math.sqrt(distance) * 0.065 - t * 5));
        if (front && p.py >= front[j].py) {
          p.px = front[j].px;
          p.py = front[j].py;
          connected = false;
          continue;
        }
        if (connected) ctx.lineTo(p.px, p.py);
        else ctx.moveTo(p.px, p.py);
        if (front) {
          ctx.moveTo(front[j].px, front[j].py);
          ctx.lineTo(p.px, p.py);
        }
        if (p.spark) ctx.fillRect(p.px - 0.65, p.py - 0.65, 1.3, 1.3);
        connected = true;
      }
      ctx.strokeStyle =
        "rgba(82,232,190," +
        (0.46 + 0.16 * sin(i * 0.072) + 0.08 * sin(t + i * 0.19)) +
        ")";
      ctx.stroke();
    }
    if (strength > 0.01) {
      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 145);
      glow.addColorStop(0, "rgba(77,255,201," + strength * 0.14 + ")");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(mx - 145, my - 145, 290, 290);
    }
    canvas.hidden = false;
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  observer.observe(hero);
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", leave);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", leave);
    canvas.hidden = true;
  };
}

export function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const frozen = useRef(false);
  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.closest("section")!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    function sync() {
      stop?.();
      stop = undefined;
      if (media.matches) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (ctx) stop = animate(canvas, hero, ctx, frozen);
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      stop?.();
      media.removeEventListener("change", sync);
    };
  }, []);
  return (
    <>
      <div className="terrain" aria-hidden="true">
        <picture>
          <source media="(max-width:760px)" srcSet="/terrain-sm.webp" />
          <img
            alt=""
            fetchPriority="high"
            width="1536"
            height="939"
            src="/terrain.webp"
          />
        </picture>
        <canvas hidden ref={ref} width="1536" height="939" />
        <b>+</b>
        <b>+</b>
        <b>+</b>
      </div>
      <Button
        variant="outline"
        size="icon"
        className="terrain-toggle"
        aria-label={
          paused ? "Play background animation" : "Pause background animation"
        }
        onClick={() => {
          frozen.current = !paused;
          setPaused(!paused);
        }}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </Button>
    </>
  );
}
