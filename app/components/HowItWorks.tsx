"use client";

import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function HowItWorks() {
  const { ref } = useReveal();
  const { lang } = useLang();
  const tx = t[lang].how;
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="how"
      className="section-pad"
      style={{
        background: "#0a0a0a",
        color: "#fff",
        padding: "120px 56px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(200,169,122,0.08), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        ref={ref}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          className="reveal"
          style={{
            textAlign: "center",
            marginBottom: "80px",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "rgba(255,255,255,0.45)",
              fontWeight: 500,
              marginBottom: "18px",
            }}
          >
            {tx.label}
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4.2vw, 56px)",
              fontWeight: 400,
              letterSpacing: "-1.5px",
              lineHeight: 1.08,
              color: "#fff",
              marginBottom: "20px",
            }}
          >
            {tx.heading1}{" "}
            <em
              style={{
                color: "rgba(255,255,255,0.45)",
                fontStyle: "italic",
              }}
            >
              {tx.heading2}
            </em>
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.55)",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            {tx.sub}
          </p>
        </div>

        {/* Stage */}
        <div
          className="how-stage"
          style={{
            position: "relative",
            minHeight: "620px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Isometric stack */}
          <div
            className="how-stack"
            style={{
              position: "relative",
              width: "420px",
              height: "420px",
              perspective: "1400px",
              transformStyle: "preserve-3d",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                transformStyle: "preserve-3d",
                transform: "rotateX(58deg) rotateZ(-42deg)",
              }}
            >
              {tx.steps.map((step, i) => {
                const isActive = active === i;
                const isDimmed = active !== null && active !== i;
                const baseZ = (2 - i) * 70;
                return (
                  <div
                    key={step.num}
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                    style={{
                      position: "absolute",
                      inset: 0,
                      transform: `translateZ(${
                        isActive ? baseZ + 40 : baseZ
                      }px)`,
                      transition:
                        "transform 0.5s cubic-bezier(0.33, 1, 0.68, 1), opacity 0.4s ease",
                      opacity: isDimmed ? 0.35 : 1,
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: isActive
                          ? "linear-gradient(135deg, rgba(200,169,122,0.45), rgba(120,60,30,0.25))"
                          : "linear-gradient(135deg, rgba(200,169,122,0.22), rgba(60,40,30,0.18))",
                        border: `1px solid ${
                          isActive
                            ? "rgba(200,169,122,0.7)"
                            : "rgba(200,169,122,0.3)"
                        }`,
                        borderRadius: "4px",
                        boxShadow: isActive
                          ? "0 30px 80px rgba(200,169,122,0.25)"
                          : "0 10px 30px rgba(0,0,0,0.4)",
                        transition: "all 0.4s ease",
                      }}
                    />
                    {/* Layer label */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transform: "rotateZ(42deg) rotateX(-58deg)",
                        pointerEvents: "none",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 500,
                          letterSpacing: "0.5px",
                          color: isActive
                            ? "#fff"
                            : "rgba(255,255,255,0.75)",
                          textShadow: "0 2px 8px rgba(0,0,0,0.6)",
                          transition: "color 0.3s ease",
                        }}
                      >
                        {step.title}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info cards */}
          {tx.steps.map((step, i) => {
            const positions = [
              { top: "0", right: "0" }, // Layer 1 — top right
              { top: "50%", left: "0", transform: "translateY(-50%)" }, // Layer 2 — left middle
              { bottom: "0", right: "0" }, // Layer 3 — bottom right
            ];
            const isActive = active === i;
            return (
              <div
                key={step.num}
                className="how-card"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                style={{
                  position: "absolute",
                  ...positions[i],
                  width: "280px",
                  padding: "22px 24px",
                  background: isActive
                    ? "rgba(20,20,20,0.95)"
                    : "rgba(15,15,15,0.85)",
                  border: `1px solid ${
                    isActive
                      ? "rgba(200,169,122,0.5)"
                      : "rgba(255,255,255,0.08)"
                  }`,
                  borderRadius: "10px",
                  backdropFilter: "blur(12px)",
                  cursor: "pointer",
                  transition: "all 0.35s ease",
                  transform: `${positions[i].transform || ""} ${
                    isActive ? "translateX(0)" : ""
                  }`,
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "rgba(200,169,122,0.8)",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    marginBottom: "10px",
                  }}
                >
                  {step.num} · {step.title}
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "#fff",
                    lineHeight: 1.4,
                    marginBottom: "10px",
                    letterSpacing: "-0.2px",
                  }}
                >
                  {step.tagline}
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {step.items.slice(0, 3).map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        fontSize: "12.5px",
                        color: "rgba(255,255,255,0.6)",
                        lineHeight: 1.5,
                        paddingLeft: "12px",
                        position: "relative",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "8px",
                          width: "5px",
                          height: "1px",
                          background: "rgba(200,169,122,0.6)",
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .how-stage {
            flex-direction: column;
            min-height: auto !important;
            gap: 24px;
          }
          .how-stack {
            width: 280px !important;
            height: 280px !important;
            margin-bottom: 32px;
          }
          .how-card {
            position: relative !important;
            top: auto !important;
            right: auto !important;
            left: auto !important;
            bottom: auto !important;
            transform: none !important;
            width: 100% !important;
            max-width: 420px !important;
          }
        }
      `}</style>
    </section>
  );
}
