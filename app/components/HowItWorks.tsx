"use client";

import { useReveal } from "../hooks/useReveal";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function HowItWorks() {
  const { ref } = useReveal();
  const { lang } = useLang();
  const tx = t[lang].how;

  return (
    <section
      id="how"
      className="section-pad"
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
          className="reveal stack-mobile"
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
              }}
            >
              {tx.heading1}
              <br />
              <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
                {tx.heading2}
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
            {tx.sub}
          </p>
        </div>

        {/* Steps grid */}
        <div
          className="grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "var(--gray-200)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {tx.steps.map((step, i) => (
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
                ((e.currentTarget as HTMLElement).style.background = "var(--cream)")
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
