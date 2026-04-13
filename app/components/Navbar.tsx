"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 56px",
        background: scrolled ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid #e2ded6" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "21px",
          letterSpacing: "-0.2px",
          color: "var(--black)",
          textDecoration: "none",
        }}
      >
        Retive
      </Link>

      {/* Center nav */}
      <ul
        style={{
          display: "flex",
          gap: "32px",
          listStyle: "none",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        {[
          { label: "How it works", href: "#how" },
          { label: "Services", href: "#services" },
          { label: "Why us", href: "#why" },
          { label: "Results", href: "#results" },
        ].map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              style={{
                fontSize: "13.5px",
                color: "var(--gray-500)",
                textDecoration: "none",
                fontWeight: 400,
                letterSpacing: "-0.1px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--black)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--gray-500)")
              }
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Right CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <a
          href="#"
          style={{
            fontSize: "13px",
            color: "var(--gray-600)",
            textDecoration: "none",
          }}
        >
          Log in
        </a>
        <a
          href="#cta"
          style={{
            background: "var(--black)",
            color: "var(--white)",
            padding: "9px 20px",
            borderRadius: "100px",
            fontSize: "13px",
            fontWeight: 500,
            textDecoration: "none",
            transition: "opacity 0.2s",
            letterSpacing: "-0.1px",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.opacity = "0.8")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.opacity = "1")
          }
        >
          Talk to us
        </a>
      </div>
    </nav>
  );
}
