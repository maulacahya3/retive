"use client";

import { useEffect, useRef } from "react";

const clients = [
  "Arkana",
  "Sinara Group",
  "Veluma",
  "Orbitix",
  "Deskara",
  "Lumenode",
  "Pilaras",
  "Kastara",
];

// Duplicate for seamless loop
const clientsDouble = [...clients, ...clients];

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "120px",
        paddingBottom: "0",
        background: "var(--white)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle radial glow behind headline */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "900px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(200,169,122,0.07) 0%, transparent 68%)",
          pointerEvents: "none",
        }}
      />

      {/* Inner content — centered like GTMLab */}
      <div
        style={{
          width: "100%",
          maxWidth: "860px",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "0",
        }}
      >
        {/* Badge pill */}
        <div
          className="anim-fade-up anim-delay-1"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--gray-100)",
            border: "1px solid var(--gray-200)",
            borderRadius: "100px",
            padding: "6px 16px",
            fontSize: "12px",
            color: "var(--gray-500)",
            fontWeight: 500,
            marginBottom: "32px",
            letterSpacing: "0.2px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#22c55e",
              flexShrink: 0,
            }}
          />
          Done-for-you digital partner
        </div>

        {/* Main headline */}
        <h1
          className="anim-fade-up anim-delay-2"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(48px, 7.5vw, 88px)",
            fontWeight: 400,
            lineHeight: 1.04,
            letterSpacing: "-3px",
            color: "var(--black)",
            marginBottom: "28px",
          }}
        >
          Tell us your problem.
          <br />
          <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
            We handle the rest.
          </em>
        </h1>

        {/* Subtext */}
        <p
          className="anim-fade-up anim-delay-3"
          style={{
            fontSize: "17px",
            color: "var(--gray-600)",
            lineHeight: 1.7,
            maxWidth: "520px",
            marginBottom: "44px",
            fontWeight: 400,
          }}
        >
          Retive analyzes your business challenges and executes the right
          solution — from websites and workflow automation to systems that run
          without you.
        </p>

        {/* CTA Buttons */}
        <div
          className="anim-fade-up anim-delay-4"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "64px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <a
            href="#cta"
            style={{
              background: "var(--black)",
              color: "var(--white)",
              padding: "14px 32px",
              borderRadius: "100px",
              fontSize: "14px",
              fontWeight: 500,
              textDecoration: "none",
              letterSpacing: "-0.2px",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "0.8")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "1")
            }
          >
            Start a conversation
          </a>
          <a
            href="#how"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "14px",
              color: "var(--gray-500)",
              textDecoration: "none",
              fontWeight: 400,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--black)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--gray-500)")
            }
          >
            See how it works
            <span style={{ fontSize: "16px" }}>→</span>
          </a>
        </div>

        {/* Social proof row — like GTMLab's YC/Forbes badges */}
        <div
          className="anim-fade-up anim-delay-5"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginBottom: "72px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            { icon: "✦", label: "300+ projects delivered" },
            { icon: "✦", label: "Avg. 12-week delivery" },
            { icon: "✦", label: "3× faster operations" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                color: "var(--gray-500)",
              }}
            >
              <span style={{ fontSize: "8px", color: "var(--gray-400)" }}>
                {item.icon}
              </span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Client logos strip — full width, borderless, like GTMLab */}
      <div
        className="anim-fade-up anim-delay-5"
        style={{
          width: "100%",
          borderTop: "1px solid var(--gray-200)",
          borderBottom: "1px solid var(--gray-200)",
          padding: "24px 0",
          display: "flex",
          alignItems: "center",
          gap: "0",
          overflow: "hidden",
          background: "var(--white)",
        }}
      >
        {/* Label */}
        <div
          style={{
            padding: "0 40px",
            fontSize: "11px",
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "1.8px",
            color: "var(--gray-400)",
            whiteSpace: "nowrap",
            borderRight: "1px solid var(--gray-200)",
            marginRight: "40px",
            flexShrink: 0,
          }}
        >
          Trusted by
        </div>

        {/* Scrolling logos */}
        <div style={{ overflow: "hidden", flex: 1 }}>
          <div
            className="animate-marquee"
            style={{
              display: "flex",
              gap: "60px",
              whiteSpace: "nowrap",
            }}
          >
            {clientsDouble.map((name, i) => (
              <span
                key={i}
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "var(--gray-400)",
                  letterSpacing: "-0.2px",
                  transition: "color 0.2s",
                  cursor: "default",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "var(--gray-600)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "var(--gray-400)")
                }
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
