"use client";

import { useReveal } from "../hooks/useReveal";

const reasons = [
  {
    num: "01",
    title: "Problem-first, not service-first",
    desc: "We don't push a service stack on you. We diagnose your actual bottleneck, then find the right solution from there.",
  },
  {
    num: "02",
    title: "We do the work",
    desc: "No handoffs, no playbook PDFs. We roll up our sleeves and build it ourselves — end to end, start to finish.",
  },
  {
    num: "03",
    title: "Results you can measure",
    desc: "Time saved. Revenue unlocked. Systems running. We define success upfront and we're accountable to it.",
  },
  {
    num: "04",
    title: "Built to run without you",
    desc: "Everything we deliver is designed to operate independently. You shouldn't depend on us just to keep things alive.",
  },
  {
    num: "05",
    title: "Small team. Real impact.",
    desc: "No bloated retainers. No account managers in the middle. You work directly with the people solving your problem.",
  },
  {
    num: "06",
    title: "Speed without shortcuts",
    desc: "We move fast because we know what we're doing — not because we're skipping steps. Quality and pace, together.",
  },
];

export default function WhyRetive() {
  const { ref } = useReveal();

  return (
    <section
      id="why"
      style={{ background: "var(--black)", padding: "100px 56px" }}
    >
      <div ref={ref} style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          className="reveal"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "60px",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                textTransform: "uppercase" as const,
                letterSpacing: "2px",
                color: "rgba(255,255,255,0.3)",
                fontWeight: 500,
                marginBottom: "16px",
              }}
            >
              Why Retive
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(30px, 3.5vw, 48px)",
                fontWeight: 400,
                letterSpacing: "-1.5px",
                lineHeight: 1.08,
                color: "var(--white)",
              }}
            >
              Not a vendor.
              <br />
              Not a consultant.
              <br />
              <em style={{ color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}>
                A partner who executes.
              </em>
            </h2>
          </div>
          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.4)",
              maxWidth: "300px",
              lineHeight: 1.65,
            }}
          >
            Most agencies sell you what they have. We start with what you
            actually need.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {reasons.map((r, i) => (
            <div
              key={r.num}
              className={`reveal reveal-d${(i % 3) + 1}`}
              style={{
                background: "var(--black)",
                padding: "40px 36px",
                transition: "background 0.25s",
                cursor: "default",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#131311")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--black)")
              }
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "48px",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.07)",
                  letterSpacing: "-2px",
                  lineHeight: 1,
                  marginBottom: "24px",
                }}
              >
                {r.num}
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--white)",
                  letterSpacing: "-0.3px",
                  marginBottom: "12px",
                  lineHeight: 1.3,
                }}
              >
                {r.title}
              </div>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "rgba(255,255,255,0.42)",
                  lineHeight: 1.72,
                }}
              >
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
