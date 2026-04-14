"use client";

import { useReveal } from "../hooks/useReveal";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function WhyRetive() {
  const { ref } = useReveal();
  const { lang } = useLang();
  const tx = t[lang].why;

  return (
    <section
      id="why"
      className="section-pad"
      style={{ background: "var(--black)", padding: "100px 56px" }}
    >
      <div ref={ref} style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          className="reveal stack-mobile"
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
              {tx.label}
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
              {tx.heading1}
              <br />
              {tx.heading2}
              <br />
              <em style={{ color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}>
                {tx.heading3}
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
            {tx.sub}
          </p>
        </div>

        {/* Grid */}
        <div
          className="grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {tx.reasons.map((r, i) => (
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
                ((e.currentTarget as HTMLElement).style.background = "var(--black)")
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
