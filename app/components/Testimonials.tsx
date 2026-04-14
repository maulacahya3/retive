"use client";

import { useReveal } from "../hooks/useReveal";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function Testimonials() {
  const { ref } = useReveal();
  const { lang } = useLang();
  const tx = t[lang].testimonials;

  return (
    <section
      id="testimonials"
      className="section-pad"
      style={{ padding: "100px 56px", background: "var(--white)" }}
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
              display: "inline",
            }}
          >
            {tx.heading}{" "}
            <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
              {tx.headingItalic}
            </em>
          </h2>
        </div>

        {/* Cards */}
        <div
          className="grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {tx.items.map((item, i) => (
            <div
              key={item.name}
              className={`reveal reveal-d${i + 1}`}
              style={{
                border: "1px solid var(--gray-200)",
                borderRadius: "16px",
                padding: "32px 28px",
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: "4px", marginBottom: "18px" }}>
                {[...Array(5)].map((_, si) => (
                  <svg
                    key={si}
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="var(--accent-warm)"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              <p
                style={{
                  fontSize: "14.5px",
                  color: "var(--gray-800)",
                  lineHeight: 1.72,
                  marginBottom: "24px",
                  fontStyle: "italic",
                }}
              >
                "{item.text}"
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "var(--gray-200)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--gray-600)",
                    flexShrink: 0,
                  }}
                >
                  {item.initials}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "var(--black)",
                      letterSpacing: "-0.2px",
                    }}
                  >
                    {item.name}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--gray-400)" }}>
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
