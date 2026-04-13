"use client";

import { useReveal } from "../hooks/useReveal";

const steps = [
  {
    num: "01",
    title: "Share your problem",
    desc: "Tell us what's not working — a process that wastes time, a system that doesn't exist yet, or a goal you can't seem to reach.",
  },
  {
    num: "02",
    title: "We analyze & plan",
    desc: "Our team maps the right solution — whether it's a website, an automated workflow, or a complete operating system for your business.",
  },
  {
    num: "03",
    title: "We execute, you grow",
    desc: "We build and deliver. You get a working solution — not a slide deck of recommendations. Not another meeting.",
  },
];

export default function HowItWorks() {
  const { ref } = useReveal();

  return (
    <section
      id="how"
      style={{
        background: "var(--cream)",
        borderTop: "1px solid var(--gray-200)",
        borderBottom: "1px solid var(--gray-200)",
        padding: "100px 56px",
      }}
    >
      <div
        ref={ref}
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        {/* Header */}
        <div
          className="reveal"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "56px",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "2px",
                color: "var(--gray-400)",
                fontWeight: 500,
                marginBottom: "16px",
              }}
            >
              How it works
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(30px, 3.5vw, 48px)",
                fontWeight: 400,
                letterSpacing: "-1.5px",
                lineHeight: 1.08,
                color: "var(--black)",
              }}
            >
              Three steps.
              <br />
              <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
                One outcome.
              </em>
            </h2>
          </div>
          <p
            style={{
              fontSize: "15px",
              color: "var(--gray-600)",
              maxWidth: "280px",
              lineHeight: 1.65,
            }}
          >
            No lengthy briefs. No guessing games. Just tell us what's slowing
            you down.
          </p>
        </div>

        {/* Steps grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "var(--gray-200)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`reveal reveal-d${i + 1}`}
              style={{
                background: "var(--cream)",
                padding: "44px 40px",
                transition: "background 0.25s",
                cursor: "default",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#ede9e1")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--cream)")
              }
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "48px",
                  fontWeight: 400,
                  color: "var(--cream-dark)",
                  letterSpacing: "-2px",
                  lineHeight: 1,
                  marginBottom: "28px",
                }}
              >
                {step.num}
              </div>
              <div
                style={{
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "var(--black)",
                  letterSpacing: "-0.4px",
                  marginBottom: "12px",
                  lineHeight: 1.3,
                }}
              >
                {step.title}
              </div>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--gray-600)",
                  lineHeight: 1.72,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
