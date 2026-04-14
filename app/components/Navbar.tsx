"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, toggle } = useLang();
  const tx = t[lang].navbar;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="nav-wrap"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid #e2ded6" : "1px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        <div
          className="nav-inner"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "18px 56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center" }}>
            <img src="/logo.svg" alt="Retive" style={{ height: "28px", width: "auto" }} />
          </Link>

          {/* Center nav — hidden on mobile */}
          <ul
            className="hide-mobile"
            style={{
              display: "flex",
              gap: "32px",
              listStyle: "none",
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            {tx.links.map((item) => (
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
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--black)")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--gray-500)")}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right — desktop */}
          <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <LangToggle lang={lang} toggle={toggle} />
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
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.8")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
            >
              {tx.cta}
            </a>
          </div>

          {/* Right — mobile: lang + hamburger */}
          <div
            style={{
              display: "none",
              alignItems: "center",
              gap: "10px",
            }}
            className="show-mobile-flex"
          >
            <LangToggle lang={lang} toggle={toggle} />
            <button
              onClick={() => setMenuOpen((o) => !o)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
              aria-label="Menu"
            >
              <span style={{
                display: "block", width: "20px", height: "1.5px",
                background: "var(--black)",
                transition: "all 0.2s",
                transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none",
              }} />
              <span style={{
                display: "block", width: "20px", height: "1.5px",
                background: "var(--black)",
                transition: "all 0.2s",
                opacity: menuOpen ? 0 : 1,
              }} />
              <span style={{
                display: "block", width: "20px", height: "1.5px",
                background: "var(--black)",
                transition: "all 0.2s",
                transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
              }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "76px",
            left: "16px",
            right: "16px",
            zIndex: 99,
            background: "rgba(255,255,255,0.96)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            border: "1px solid var(--gray-200)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {tx.links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: "15px",
                color: "var(--gray-600)",
                textDecoration: "none",
                fontWeight: 400,
                padding: "10px 12px",
                borderRadius: "10px",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--gray-100)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
            >
              {item.label}
            </a>
          ))}
          <div style={{ height: "1px", background: "var(--gray-200)", margin: "8px 0" }} />
          <a
            href="#cta"
            onClick={() => setMenuOpen(false)}
            style={{
              background: "var(--black)",
              color: "var(--white)",
              padding: "12px 20px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: 500,
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            {tx.cta}
          </a>
        </div>
      )}
    </>
  );
}

function LangToggle({ lang, toggle }: { lang: "en" | "id"; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      style={{
        display: "flex",
        alignItems: "center",
        background: "var(--gray-100)",
        border: "1px solid var(--gray-200)",
        borderRadius: "100px",
        padding: "3px",
        cursor: "pointer",
      }}
    >
      {(["en", "id"] as const).map((l) => (
        <span
          key={l}
          style={{
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.5px",
            padding: "4px 10px",
            borderRadius: "100px",
            transition: "all 0.2s",
            background: lang === l ? "var(--black)" : "transparent",
            color: lang === l ? "var(--white)" : "var(--gray-400)",
            textTransform: "uppercase" as const,
          }}
        >
          {l}
        </span>
      ))}
    </button>
  );
}
