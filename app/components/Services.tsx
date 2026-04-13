"use client";

import { useReveal } from "../hooks/useReveal";

const services = [
  {
    tag: "Build",
    title: "Websites & Applications",
    desc: "From landing pages to full-scale web applications. Designed to convert, built to last — delivered without the usual back-and-forth.",
  },
  {
    tag: "Automate",
    title: "Workflow Automation",
    desc: "Repetitive tasks drain your team. We identify what can run automatically and build the systems that make it happen — reliably, every time.",
  },
  {
    tag: "Systemize",
    title: "Lean Operating Systems",
    desc: "We connect your tools, processes, and team into a system that runs smoothly — even when you're not watching every step.",
  },
  {
    tag: "Solve",
    title: "Custom Solutions",
    desc: "Not every problem fits a template. If your challenge is unique, we design something specifically for it — from the ground up.",
  },
];

export default function Services() {
  const { ref } = useReveal();

  return (
    <section id="services" style={{ padding: "100px 56px", background: "var(--white)" }}>
      <div ref={ref} style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
                textTransform: "uppercase" as const,
                letterSpacing: "2px",
                color: "var(--gray-400)",
                fontWeight: 500,
                marginBottom: "16px",
              }}
            >
              What we do
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(30px, 3.5vw, 48px)",
                fontWeight: 400,
                letterSpacing: "-1.5px",
                lineHeight: 1.08,
                color: "var(--black)",
                maxWidth: "520px",
              }}
            >
              Every problem has a shape.{" "}
              <em style={{ color: "var(--gray-400)", fontStyle: "italic" }}>
                We know how to solve each one.
              </em>
            </h2>
          </div>
          <a
            href="#cta"
            style={{
              background: "var(--black)",
              color: "var(--white)",
              padding: "11px 22px",
              borderRadius: "100px",
              fontSize: "13px",
              fontWeight: 500,
              textDecoration: "none",
              flexShrink: 0,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "0.8")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "1")
            }
          >
            Talk to us →
          </a>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "16px",
          }}
        >
          {services.map((s, i) => (
            <ServiceCard key={s.tag} service={s} delay={i % 2 === 0 ? 1 : 2} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  delay,
}: {
  service: (typeof services)[0];
  delay: number;
}) {
  return (
    <div
      className={`reveal reveal-d${delay}`}
      style={{
        border: "1px solid var(--gray-200)",
        borderRadius: "16px",
        padding: "44px 40px",
        transition: "border-color 0.2s, transform 0.25s",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--gray-500)";
        el.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--gray-200)";
        el.style.transform = "translateY(0)";
      }}
    >
      <span
        style={{
          display: "inline-block",
          background: "var(--gray-100)",
          borderRadius: "100px",
          padding: "5px 14px",
          fontSize: "11px",
          fontWeight: 500,
          textTransform: "uppercase" as const,
          letterSpacing: "1.5px",
          color: "var(--gray-500)",
          marginBottom: "24px",
        }}
      >
        {service.tag}
      </span>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "26px",
          fontWeight: 400,
          letterSpacing: "-0.8px",
          color: "var(--black)",
          lineHeight: 1.15,
          marginBottom: "14px",
        }}
      >
        {service.title}
      </h3>
      <p
        style={{
          fontSize: "14px",
          color: "var(--gray-600)",
          lineHeight: 1.75,
          maxWidth: "340px",
        }}
      >
        {service.desc}
      </p>
      <a
        href="#cta"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          marginTop: "32px",
          fontSize: "13px",
          fontWeight: 500,
          color: "var(--black)",
          textDecoration: "none",
          borderBottom: "1px solid var(--gray-200)",
          paddingBottom: "2px",
          transition: "border-color 0.2s",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLElement).style.borderColor = "var(--black)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLElement).style.borderColor = "var(--gray-200)")
        }
      >
        Learn more →
      </a>
    </div>
  );
}
