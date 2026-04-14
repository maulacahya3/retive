"use client";

import { useReveal } from "../hooks/useReveal";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function CTA() {
  const { ref } = useReveal();
  const { lang } = useLang();
  const tx = t[lang].cta;

  return (
    <section
      id="cta"
      className="section-pad"
      style={{ background: "var(--black)", padding: "120px 56px" }}
    >
      <div
        ref={ref}
        className="grid-2"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
      >
        {/* Left */}
        <div className="reveal">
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
              fontSize: "clamp(34px, 4vw, 52px)",
              fontWeight: 400,
              letterSpacing: "-1.5px",
              lineHeight: 1.08,
              color: "var(--white)",
              maxWidth: "400px",
              marginBottom: "20px",
            }}
          >
            {tx.heading}{" "}
            <em style={{ color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}>
              {tx.headingItalic}
            </em>
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.68,
              maxWidth: "380px",
            }}
          >
            {tx.sub}
          </p>
        </div>

        {/* Right */}
        <div className="reveal reveal-d2">
          <p
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.5)",
              marginBottom: "16px",
              fontWeight: 400,
            }}
          >
            {tx.inputHint}
          </p>

          <div style={{ display: "flex", gap: "10px", marginBottom: "14px" }}>
            <input
              type="email"
              placeholder={tx.placeholder}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "10px",
                padding: "13px 18px",
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                color: "var(--white)",
                outline: "none",
              }}
              onFocus={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.3)")
              }
              onBlur={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.12)")
              }
            />
            <button
              style={{
                background: "var(--white)",
                color: "var(--black)",
                padding: "13px 22px",
                borderRadius: "10px",
                fontSize: "13px",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "opacity 0.2s",
                letterSpacing: "-0.1px",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "0.88")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "1")
              }
            >
              {tx.button}
            </button>
          </div>

          <p
            style={{
              fontSize: "12px",
              color: "rgba(255,255,255,0.28)",
              marginBottom: "36px",
            }}
          >
            {tx.reachUs}{" "}
            <strong style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>
              hello@retive.co
            </strong>
          </p>

          <div
            style={{
              height: "1px",
              background: "rgba(255,255,255,0.08)",
              marginBottom: "28px",
            }}
          />

          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {tx.perks.map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "13.5px",
                  color: "rgba(255,255,255,0.45)",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.07)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                  }}
                >
                  {item.icon}
                </div>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
