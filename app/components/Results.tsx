"use client";

import { useReveal } from "../hooks/useReveal";

const results = [
  {
    metric: "3×",
    label: "Faster operations",
    text: "A logistics startup cut order processing time by 66% after we automated their entire intake and dispatch workflow.",
    tag: "Logistics & Ops",
  },
  {
    metric: "0h",
    label: "Manual reporting per week",
    text: "A retail brand eliminated weekly manual reports entirely — their dashboard now updates itself in real time.",
    tag: "Retail",
  },
  {
    metric: "12w",
    label: "From idea to live",
    text: "A service business went from zero digital presence to a fully operational website and booking system in 3 months.",
    tag: "Professional Services",
  },
];

export default function Results() {
  const { ref } = useReveal();

  return (
    <section
      id="results"
      style={{
        background: "var(--cream)",
        borderTop: "1px solid var(--gray-200)",
        borderBottom: "1px solid var(--gray-200)",
        padding: "100px 56px",
      }}
    >
      <div ref={ref} style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          className="reveal"
          style={{ textAlign: "center", marginBottom: "56px" }}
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
            Impact
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(30px, 3.5vw, 48px)",
              fontWeight: 400,
              letterSpacing: "-1.5px",
              lineHeight: 1.08,
              color: "var(--black)",
              display: "inline",
            }}
          >
            Real results,{" "}
            <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
              real businesses
            </em>
          </h2>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {results.map((r, i) => (
            <div
              key={r.metric}
              className={`reveal reveal-d${i + 1}`}
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "36px 32px",
                transition: "transform 0.25s",
                cursor: "default",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.transform =
                  "translateY(-3px)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)")
              }
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "56px",
                  fontWeight: 400,
                  color: "var(--black)",
                  letterSpacing: "-3px",
                  lineHeight: 1,
                  marginBottom: "6px",
                }}
              >
                {r.metric}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--gray-400)",
                  marginBottom: "24px",
                  fontWeight: 400,
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.8px",
                }}
              >
                {r.label}
              </div>
              <div
                style={{
                  height: "1px",
                  background: "var(--gray-200)",
                  marginBottom: "20px",
                }}
              />
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--gray-600)",
                  lineHeight: 1.68,
                }}
              >
                {r.text}
              </p>
              <span
                style={{
                  display: "inline-block",
                  marginTop: "24px",
                  background: "var(--gray-100)",
                  borderRadius: "100px",
                  padding: "4px 12px",
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "var(--gray-500)",
                  textTransform: "uppercase" as const,
                  letterSpacing: "1px",
                }}
              >
                {r.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
