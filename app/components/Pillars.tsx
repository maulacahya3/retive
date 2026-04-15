"use client";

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
        padding: "100px 56px",
        background: "var(--white)",
      }}
    >
      <div ref={ref} style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          className="reveal"
          style={{
            textAlign: "center",
            marginBottom: "56px",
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
        <div
          className="grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "16px",
          }}
        >
          {tx.items.map((item, i) => (
            <PillarCard
              key={item.title}
              title={item.title}
              desc={item.desc}
              visual={visuals[i]}
              delay={(i % 4) + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({
  title,
  desc,
  visual,
  delay,
}: {
  title: string;
  desc: string;
  visual: React.ReactNode;
  delay: number;
}) {
  return (
    <div
      className={`reveal reveal-d${delay}`}
      style={{
        border: "1px solid var(--gray-200)",
        borderRadius: "20px",
        padding: "0",
        background: "var(--cream)",
        transition: "border-color 0.25s, transform 0.25s",
        cursor: "default",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--gray-500)";
        el.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--gray-200)";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Visual area */}
      <div
        style={{
          height: "280px",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(180deg, var(--cream) 0%, var(--cream-dark) 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {visual}
      </div>

      {/* Text */}
      <div style={{ padding: "36px 40px 44px" }}>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "30px",
            fontWeight: 400,
            letterSpacing: "-0.8px",
            color: "var(--black)",
            lineHeight: 1.15,
            marginBottom: "14px",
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

/* Visual 1: Quick Delivery — flip clock/countdown */
function QuickDeliveryVisual() {
  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
      {["02", "14", "38"].map((n, i) => (
        <div
          key={i}
          style={{
            background: "var(--black)",
            color: "var(--white)",
            fontFamily: "var(--font-display)",
            fontSize: "56px",
            fontWeight: 400,
            padding: "18px 22px",
            borderRadius: "12px",
            letterSpacing: "-2px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            position: "relative",
            minWidth: "88px",
            textAlign: "center" as const,
          }}
        >
          {n}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              height: "1px",
              background: "rgba(255,255,255,0.1)",
            }}
          />
        </div>
      ))}
      <div
        style={{
          marginLeft: "8px",
          display: "flex",
          flexDirection: "column" as const,
          fontSize: "10px",
          color: "var(--gray-500)",
          letterSpacing: "1.5px",
          textTransform: "uppercase" as const,
          gap: "4px",
        }}
      >
        <span>WEEKS</span>
        <span>TO LIVE</span>
      </div>
    </div>
  );
}

/* Visual 2: AI-Powered Build — node automation flow */
function AiVisual() {
  const nodes = [
    { label: "Trigger", x: 40, y: 80 },
    { label: "AI Agent", x: 160, y: 40, highlight: true },
    { label: "Action", x: 280, y: 80 },
    { label: "Output", x: 160, y: 140 },
  ];

  return (
    <svg width="360" height="200" viewBox="0 0 360 200">
      {/* Connections */}
      <path
        d="M 85 95 Q 120 75 155 55"
        stroke="var(--gray-400)"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="3 3"
      />
      <path
        d="M 205 55 Q 240 75 275 95"
        stroke="var(--gray-400)"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="3 3"
      />
      <path
        d="M 180 70 L 180 125"
        stroke="var(--gray-400)"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="3 3"
      />
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x}, ${n.y})`}>
          <rect
            width="85"
            height="30"
            rx="8"
            fill={n.highlight ? "var(--black)" : "var(--white)"}
            stroke={n.highlight ? "var(--black)" : "var(--gray-300, #d4cfc4)"}
            strokeWidth="1"
          />
          <circle
            cx="12"
            cy="15"
            r="3"
            fill={n.highlight ? "#c8a97a" : "var(--gray-400)"}
          />
          <text
            x="22"
            y="19"
            fontSize="10"
            fontFamily="var(--font-sans)"
            fontWeight="500"
            fill={n.highlight ? "var(--white)" : "var(--black)"}
          >
            {n.label}
          </text>
        </g>
      ))}
      {/* Pulse indicator on highlighted node */}
      <circle cx="240" cy="55" r="4" fill="#22c55e">
        <animate
          attributeName="opacity"
          values="1;0.3;1"
          dur="1.8s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

/* Visual 3: One Team, All Angles — hub & spoke */
function OneTeamVisual() {
  const spokes = ["Design", "Dev", "Ads", "Social", "Automation"];
  const radius = 90;
  const cx = 180;
  const cy = 100;

  return (
    <svg width="360" height="200" viewBox="0 0 360 200">
      {spokes.map((label, i) => {
        const angle = (i * 2 * Math.PI) / spokes.length - Math.PI / 2;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        return (
          <g key={i}>
            <line
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke="var(--gray-300, #d4cfc4)"
              strokeWidth="1"
            />
            <rect
              x={x - 32}
              y={y - 12}
              width="64"
              height="24"
              rx="12"
              fill="var(--white)"
              stroke="var(--gray-300, #d4cfc4)"
              strokeWidth="1"
            />
            <text
              x={x}
              y={y + 4}
              fontSize="10"
              fontFamily="var(--font-sans)"
              fontWeight="500"
              fill="var(--black)"
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        );
      })}
      {/* Center hub */}
      <circle
        cx={cx}
        cy={cy}
        r="22"
        fill="var(--black)"
        stroke="#c8a97a"
        strokeWidth="2"
      />
      <text
        x={cx}
        y={cy + 4}
        fontSize="10"
        fontFamily="var(--font-sans)"
        fontWeight="600"
        fill="var(--white)"
        textAnchor="middle"
      >
        Retive
      </text>
    </svg>
  );
}

/* Visual 4: 100% Yours — certificate/handover */
function YoursVisual() {
  return (
    <div
      style={{
        position: "relative",
        width: "240px",
        height: "170px",
      }}
    >
      {/* Back paper */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "rotate(-4deg) translateX(-6px)",
          background: "var(--white)",
          border: "1px solid var(--gray-300, #d4cfc4)",
          borderRadius: "8px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
        }}
      />
      {/* Front paper */}
      <div
        style={{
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
        }}
      >
        <div>
          <div
            style={{
              fontSize: "9px",
              letterSpacing: "1.5px",
              textTransform: "uppercase" as const,
              color: "var(--gray-400)",
              fontWeight: 500,
              marginBottom: "8px",
            }}
          >
            Handover
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontWeight: 400,
              color: "var(--black)",
              letterSpacing: "-0.3px",
              lineHeight: 1.2,
            }}
          >
            All assets <em style={{ color: "#c8a97a" }}>transferred</em>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "10px",
            color: "var(--gray-500)",
          }}
        >
          <span
            style={{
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
            }}
          >
            ✓
          </span>
          Code · Designs · Accounts · Docs
        </div>
      </div>
    </div>
  );
}
