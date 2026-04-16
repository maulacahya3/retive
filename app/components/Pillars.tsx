"use client";

import { useRef, useEffect } from "react";
import { useReveal } from "../hooks/useReveal";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function Pillars() {
  const { ref } = useReveal();
  const { lang } = useLang();
  const tx = t[lang].pillars;

  const visuals = [
    <QuickDeliveryVisual key="v1" />,
    <AiVisual key="v2" />,
    <OneTeamVisual key="v3" />,
    <YoursVisual key="v4" />,
  ];

  return (
    <section
      id="pillars"
      className="section-pad"
      style={{
        padding: "72px 56px",
        background: "var(--white)",
      }}
    >
      <div ref={ref} style={{ maxWidth: "75%", margin: "0 auto" }}>
        {/* Header */}
        <div
          className="reveal"
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              textTransform: "uppercase" as const,
              letterSpacing: "2px",
              color: "var(--gray-400)",
              fontWeight: 500,
              marginBottom: "16px",
            }}
          >
            {tx.label}
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(30px, 3.5vw, 48px)",
              fontWeight: 400,
              letterSpacing: "-1.5px",
              lineHeight: 1.08,
              color: "var(--black)",
              marginBottom: "18px",
            }}
          >
            {tx.heading1}{" "}
            <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
              {tx.heading2}
            </em>
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "var(--gray-600)",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            {tx.sub}
          </p>
        </div>

        {/* Grid */}
        <PillarGrid items={tx.items} visuals={visuals} />
      </div>
    </section>
  );
}

const PUZZLE_DIRS = ["puzzle-tl", "puzzle-tr", "puzzle-bl", "puzzle-br"] as const;

function PillarGrid({ items, visuals }: { items: { title: string; desc: string }[]; visuals: React.ReactNode[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll(".puzzle-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("on");
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={gridRef}
      className="grid-2"
      style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}
    >
      {items.map((item, i) => (
        <PillarCard
          key={item.title}
          title={item.title}
          desc={item.desc}
          visual={visuals[i]}
          puzzleDir={PUZZLE_DIRS[i]}
          delay={i + 1}
        />
      ))}
    </div>
  );
}

function PillarCard({
  title,
  desc,
  visual,
  puzzleDir,
  delay,
}: {
  title: string;
  desc: string;
  visual: React.ReactNode;
  puzzleDir: string;
  delay: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;

    const inner = card.querySelector(".pillar-visual-inner") as HTMLElement;
    if (inner) {
      const px = ((x - cx) / cx) * -10;
      const py = ((y - cy) / cy) * -10;
      inner.style.transform = `translate(${px}px, ${py}px) scale(1.06)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    card.style.borderColor = "var(--gray-200)";
    const inner = card.querySelector(".pillar-visual-inner") as HTMLElement;
    if (inner) inner.style.transform = "translate(0px, 0px) scale(1)";
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.borderColor = "var(--gray-400)";
  };

  return (
    <div
      ref={cardRef}
      className={`puzzle-card ${puzzleDir} puzzle-d${delay}`}
      style={{
        border: "1px solid var(--gray-200)",
        borderRadius: "20px",
        padding: "0",
        background: "var(--cream)",
        transition: "border-color 0.25s, transform 0.12s ease-out",
        cursor: "default",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        willChange: "transform",
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Visual area */}
      <div
        className="pillar-visual"
        style={{
          height: "220px",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(180deg, var(--cream) 0%, var(--cream-dark) 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="pillar-visual-inner"
          style={{
            transition: "transform 0.15s ease-out",
          }}
        >
          {visual}
        </div>
      </div>

      {/* Text */}
      <div style={{ padding: "28px 32px 36px" }}>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "30px",
            fontWeight: 400,
            letterSpacing: "-0.8px",
            color: "var(--black)",
            lineHeight: 1.15,
            marginBottom: "8px",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: "15px",
            color: "var(--gray-600)",
            lineHeight: 1.7,
            maxWidth: "420px",
          }}
        >
          {desc}
        </p>
      </div>
    </div>
  );
}

/* ============ VISUALS ============ */

/* Visual 1: Quick Delivery — project timeline */
function QuickDeliveryVisual() {
  const phases = [
    { label: "Kickoff", w: 12, done: true },
    { label: "Design", w: 22, done: true },
    { label: "Build", w: 36, done: true },
    { label: "Launch", w: 18, done: false, active: true },
  ];

  return (
    <div style={{ width: "100%", padding: "0 32px", boxSizing: "border-box" as const }}>
      {/* Week labels */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        {["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"].map((w) => (
          <span key={w} style={{ fontSize: "9px", color: "var(--gray-400)", letterSpacing: "0.5px" }}>{w}</span>
        ))}
      </div>

      {/* Bars */}
      <div style={{ display: "flex", flexDirection: "column" as const, gap: "8px" }}>
        {phases.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "10px", color: "var(--gray-500)", width: "44px", flexShrink: 0 }}>{p.label}</span>
            <div style={{ flex: 1, height: "6px", background: "rgba(0,0,0,0.07)", borderRadius: "99px", overflow: "hidden" }}>
              <div style={{
                width: `${p.w * 2.7}%`,
                height: "100%",
                borderRadius: "99px",
                background: p.active ? "#c8a97a" : p.done ? "var(--black)" : "transparent",
              }} />
            </div>
            {p.done && !p.active && (
              <span style={{ fontSize: "10px", color: "#22c55e", flexShrink: 0 }}>✓</span>
            )}
            {p.active && (
              <span style={{ fontSize: "9px", color: "#c8a97a", flexShrink: 0, fontWeight: 600 }}>LIVE</span>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", animation: "ping 1.5s ease-out infinite", opacity: 0.5 }} />
        </div>
        <span style={{ fontSize: "11px", color: "var(--gray-500)" }}>Delivered in <strong style={{ color: "var(--black)" }}>4 weeks</strong></span>
      </div>
    </div>
  );
}

/* Visual 2: AI-Powered Build — prompt → output UI */
function AiVisual() {
  return (
    <div style={{ width: "100%", padding: "0 28px", boxSizing: "border-box" as const, display: "flex", flexDirection: "column" as const, gap: "8px" }}>
      {/* Input row */}
      <div style={{
        background: "var(--white)",
        border: "1px solid #e2ded6",
        borderRadius: "10px",
        padding: "10px 14px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}>
        <span style={{ fontSize: "11px", color: "var(--gray-400)", flexShrink: 0 }}>Prompt</span>
        <span style={{ fontSize: "11px", color: "var(--black)", fontWeight: 500 }}>Build me a lead capture flow</span>
      </div>

      {/* Output rows */}
      {[
        { label: "UI/UX", value: "Landing page designed", color: "#c8a97a" },
        { label: "Code", value: "Form + backend wired", color: "var(--black)" },
        { label: "CRM", value: "Auto-synced to Notion", color: "#22c55e" },
      ].map((row, i) => (
        <div key={i} style={{
          background: "var(--white)",
          border: "1px solid #e2ded6",
          borderRadius: "10px",
          padding: "9px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <span style={{ fontSize: "10px", color: "var(--gray-400)", letterSpacing: "0.3px" }}>{row.label}</span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: row.color }} />
            <span style={{ fontSize: "11px", color: "var(--black)", fontWeight: 500 }}>{row.value}</span>
          </div>
        </div>
      ))}

      {/* Powered by */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "2px" }}>
        <span style={{ fontSize: "9px", color: "var(--gray-400)", letterSpacing: "0.5px" }}>POWERED BY AI · BUILT BY RETIVE</span>
      </div>
    </div>
  );
}

/* Visual 3: One Team, All Angles — service grid */
function OneTeamVisual() {
  const services = [
    { label: "UI/UX Design", icon: "✦" },
    { label: "Web & App", icon: "⬡" },
    { label: "Performance Ads", icon: "◈" },
    { label: "Social Media", icon: "◎" },
    { label: "Automation", icon: "⟳" },
    { label: "Strategy", icon: "◆" },
  ];

  return (
    <div style={{ padding: "0 28px", width: "100%", boxSizing: "border-box" as const }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
        {services.map((s, i) => (
          <div key={i} style={{
            background: "var(--white)",
            border: "1px solid #e2ded6",
            borderRadius: "10px",
            padding: "10px 8px",
            display: "flex",
            flexDirection: "column" as const,
            alignItems: "center",
            gap: "5px",
          }}>
            <span style={{ fontSize: "14px", color: "var(--black)" }}>{s.icon}</span>
            <span style={{ fontSize: "9px", color: "var(--gray-600)", fontWeight: 500, textAlign: "center" as const, letterSpacing: "0.2px", lineHeight: 1.3 }}>{s.label}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "10px", textAlign: "center" as const }}>
        <span style={{ fontSize: "10px", color: "var(--gray-400)", letterSpacing: "0.5px" }}>ONE TEAM · ONE DIRECTION</span>
      </div>
    </div>
  );
}

/* Visual 4: 100% Yours — certificate/handover */
function YoursVisual() {
  return (
    <div style={{ position: "relative", width: "240px", height: "170px" }}>
      {/* Back paper */}
      <div style={{
        position: "absolute",
        inset: 0,
        transform: "rotate(-4deg) translateX(-6px)",
        background: "var(--white)",
        border: "1px solid var(--gray-300, #d4cfc4)",
        borderRadius: "8px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
      }} />
      {/* Front paper */}
      <div style={{
        position: "absolute",
        inset: 0,
        transform: "rotate(3deg)",
        background: "var(--white)",
        border: "1px solid var(--gray-300, #d4cfc4)",
        borderRadius: "8px",
        padding: "18px 22px",
        boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column" as const,
        justifyContent: "space-between",
      }}>
        <div>
          <div style={{
            fontSize: "9px",
            letterSpacing: "1.5px",
            textTransform: "uppercase" as const,
            color: "var(--gray-400)",
            fontWeight: 500,
            marginBottom: "8px",
          }}>
            Handover
          </div>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "18px",
            fontWeight: 400,
            color: "var(--black)",
            letterSpacing: "-0.3px",
            lineHeight: 1.2,
          }}>
            All assets <em style={{ color: "#c8a97a" }}>transferred</em>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "10px", color: "var(--gray-500)" }}>
          <span style={{
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            background: "#22c55e",
            color: "#fff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "10px",
            fontWeight: 700,
          }}>✓</span>
          Code · Designs · Accounts · Docs
        </div>
      </div>
    </div>
  );
}
