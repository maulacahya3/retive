"use client";

import { useReveal } from "../hooks/useReveal";

const testimonials = [
  {
    initials: "AR",
    name: "Andi Rahmat",
    role: "Operations Lead, Arkana",
    text: "We'd been stuck with the same broken workflow for a year. Retive diagnosed it in one call and had a working solution in six weeks. It just runs now.",
  },
  {
    initials: "SN",
    name: "Sarah Nabilah",
    role: "CEO, Veluma",
    text: "They didn't try to sell us a package. They actually listened to what we needed and built something that fits exactly how we work. Rare.",
  },
  {
    initials: "BW",
    name: "Bagus Wicaksono",
    role: "Founder, Deskara",
    text: "Our new site went live in under two months and conversions doubled in the first quarter. The process was completely painless.",
  },
];

export default function Testimonials() {
  const { ref } = useReveal();

  return (
    <section
      id="testimonials"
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
            What they say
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
            Trusted by teams who needed things{" "}
            <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
              done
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
          {testimonials.map((t, i) => (
            <div
              key={t.name}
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
                "{t.text}"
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
                  {t.initials}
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
                    {t.name}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--gray-400)" }}>
                    {t.role}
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
