"use client";

import { useRef, useEffect } from "react";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

const CELL = 48;
const FALL_DUR = 420;
const RISE_DUR = 380;
const PAUSE_DUR = 100;
const TRIGGER_R = 110;

type Phase = "idle" | "falling" | "pausing" | "rising";

type Cell = {
  phase: Phase;
  t: number;
  delay: number;
};

function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const cells = useRef<Map<string, Cell>>(new Map());
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let W = 0, H = 0;

    function resize() {
      if (!canvas) return;
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function onMove(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    window.addEventListener("mousemove", onMove);

    function draw(now: number) {
      if (!canvas) return;
      ctx.clearRect(0, 0, W, H);

      const cols = Math.ceil(W / CELL) + 1;
      const rows = Math.ceil(H / CELL) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * CELL;
          const y = r * CELL;
          const cx = x + CELL / 2;
          const cy = y + CELL / 2;

          const dx = mouse.current.x - cx;
          const dy = mouse.current.y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const key = `${c},${r}`;
          let cell = cells.current.get(key);

          // Trigger collapse when cursor enters radius
          if (dist < TRIGGER_R && (!cell || cell.phase === "idle")) {
            const stagger = (dist / TRIGGER_R) * 150;
            cells.current.set(key, { phase: "falling", t: now, delay: stagger });
            cell = cells.current.get(key)!;
          }

          // Advance phase
          if (cell) {
            const elapsed = now - cell.t - cell.delay;
            if (elapsed < 0) {
              drawBox(ctx, x, y, "idle", 0);
              continue;
            }

            if (cell.phase === "falling" && elapsed >= FALL_DUR) {
              cell.phase = "pausing";
              cell.t = now;
              cell.delay = 0;
            } else if (cell.phase === "pausing" && elapsed >= PAUSE_DUR) {
              cell.phase = "rising";
              cell.t = now;
              cell.delay = 0;
            } else if (cell.phase === "rising" && elapsed >= RISE_DUR) {
              if (dist < TRIGGER_R) {
                cell.phase = "falling";
                cell.t = now;
                cell.delay = (dist / TRIGGER_R) * 80;
              } else {
                cells.current.delete(key);
                drawBox(ctx, x, y, "idle", 0);
                continue;
              }
            }

            const progress = Math.max(0, Math.min(1, elapsed / getDur(cell.phase)));
            drawBox(ctx, x, y, cell.phase, progress);
          } else {
            drawBox(ctx, x, y, "idle", 0);
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

function getDur(phase: Phase) {
  if (phase === "falling") return FALL_DUR;
  if (phase === "pausing") return PAUSE_DUR;
  return RISE_DUR;
}

function drawBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  phase: Phase,
  progress: number,
) {
  ctx.save();

  if (phase === "idle") {
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(0,0,0,0.055)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(x, y, CELL, CELL);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (phase === "pausing") {
    ctx.restore();
    return;
  }

  if (phase === "falling") {
    const ease = progress * progress;
    const ty = ease * CELL * 1.2;
    const alpha = 1 - ease;

    ctx.globalAlpha = Math.max(0, alpha);
    ctx.translate(0, ty);

    ctx.strokeStyle = `rgba(200, 169, 122, ${0.6 * (1 - ease)})`;
    ctx.fillStyle = `rgba(200, 169, 122, ${0.15 * (1 - ease)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(x, y, CELL, CELL);
    ctx.fill();
    ctx.stroke();
  } else if (phase === "rising") {
    const ease = 1 - (1 - progress) * (1 - progress);
    const ty = (1 - ease) * -CELL * 0.5;
    const alpha = ease;

    ctx.globalAlpha = Math.max(0, alpha);
    ctx.translate(0, ty);

    ctx.strokeStyle = "rgba(0,0,0,0.055)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(x, y, CELL, CELL);
    ctx.stroke();
  }

  ctx.restore();
}

export default function Hero() {
  const { lang } = useLang();
  const tx = t[lang].hero;

  return (
    <section
      className="hero-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "120px",
        paddingBottom: "0",
        background: "var(--white)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid animation */}
      <GridCanvas />

      {/* Radial fade mask */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, var(--white) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Inner content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1200px",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "0",
        }}
      >
        {/* Badge pill */}
        <div
          className="anim-fade-up anim-delay-1 hero-badge"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--gray-100)",
            border: "1px solid var(--gray-200)",
            borderRadius: "100px",
            padding: "6px 16px",
            fontSize: "12px",
            color: "var(--gray-500)",
            fontWeight: 500,
            marginBottom: "32px",
            letterSpacing: "0.2px",
          }}
        >
          {tx.badge}
        </div>

        {/* Main headline */}
        <h1
          className="anim-fade-up anim-delay-2 hero-headline"
          style={{
            fontFamily: "'Saffela', Georgia, serif",
            fontSize: "clamp(36px, 7vw, 96px)",
            fontWeight: 400,
            lineHeight: 1.06,
            letterSpacing: "-2.5px",
            color: "var(--black)",
            marginBottom: "28px",
            maxWidth: "100%",
          }}
        >
          {tx.headline1}
          <br />
          <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
            {tx.headline2}
          </em>
        </h1>

        {/* Subtext */}
        <p
          className="anim-fade-up anim-delay-3 hero-sub"
          style={{
            fontSize: "17px",
            color: "var(--gray-600)",
            lineHeight: 1.7,
            maxWidth: "520px",
            marginBottom: "44px",
            fontWeight: 400,
          }}
        >
          {tx.sub}
        </p>

        {/* CTA Buttons */}
        <div
          className="anim-fade-up anim-delay-4 hero-cta"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "42px",
            marginBottom: "80px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <a
            href="#cta"
            style={{
              background: "var(--black)",
              color: "var(--white)",
              padding: "14px 32px",
              borderRadius: "100px",
              fontSize: "14px",
              fontWeight: 500,
              textDecoration: "none",
              letterSpacing: "-0.2px",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "0.8")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "1")
            }
          >
            {tx.cta1}
          </a>
          <a
            href="#how"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "14px",
              color: "var(--gray-500)",
              textDecoration: "none",
              fontWeight: 400,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--black)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--gray-500)")
            }
          >
            {tx.cta2}
            <span style={{ fontSize: "16px" }}>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
