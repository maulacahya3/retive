"use client";

import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function FAQ() {
  const { ref } = useReveal();
  const { lang } = useLang();
  const tx = t[lang].faq;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="section-pad"
      style={{ padding: "100px 56px", background: "var(--white)" }}
    >
      <div ref={ref} style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: "56px" }}>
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
            }}
          >
            {tx.heading}{" "}
            <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
              {tx.headingItalic}
            </em>
          </h2>
        </div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {tx.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`reveal reveal-d${Math.min(i + 1, 6)}`}
                style={{
                  borderTop: "1px solid var(--gray-200)",
                  ...(i === tx.items.length - 1
                    ? { borderBottom: "1px solid var(--gray-200)" }
                    : {}),
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "24px",
                    padding: "24px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "var(--black)",
                      letterSpacing: "-0.2px",
                      lineHeight: 1.4,
                    }}
                  >
                    {item.q}
                  </span>
                  <span
                    style={{
                      flexShrink: 0,
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: isOpen ? "var(--black)" : "var(--gray-100)",
                      border: "1px solid",
                      borderColor: isOpen ? "var(--black)" : "var(--gray-200)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.25s",
                      color: isOpen ? "var(--white)" : "var(--gray-500)",
                      fontSize: "16px",
                      lineHeight: 1,
                    }}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  style={{
                    overflow: "hidden",
                    maxHeight: isOpen ? "300px" : "0",
                    transition: "max-height 0.35s ease",
                  }}
                >
                  <p
                    style={{
                      fontSize: "15px",
                      color: "var(--gray-600)",
                      lineHeight: 1.72,
                      paddingBottom: "24px",
                      maxWidth: "680px",
                    }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
