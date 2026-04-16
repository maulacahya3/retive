"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "../context/LanguageContext";
import { t } from "../translations";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, toggle } = useLang();
  const tx = t[lang].navbar;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["how", "why", "cta"];
    const targets = [
      ...sectionIds.map((id) => document.getElementById(id)),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      () => {
        // Check which element is covering the navbar (top ~60px)
        const navY = 60;
        const el = document.elementFromPoint(window.innerWidth / 2, navY);
        if (!el) return;
        const section = el.closest("section, footer, main > *");
        if (!section) return;
        const bg = window.getComputedStyle(section).backgroundColor;
        // Parse rgb and decide dark/light
        const match = bg.match(/\d+/g);
        if (!match) return;
        const [r, g, b] = match.map(Number);
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        setIsDark(luminance < 0.4);
      },
      { threshold: [0, 0.1, 0.5, 1] }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  // Derived theme tokens
  const navBg = scrolled
    ? isDark
      ? "rgba(10,10,10,0.92)"
      : "rgba(255,255,255,0.96)"
    : "transparent";
  const navBorder = scrolled
    ? isDark
      ? "1px solid rgba(255,255,255,0.10)"
      : "1px solid #e2ded6"
    : "1px solid transparent";
  const linkColor = isDark ? "rgba(255,255,255,0.55)" : "var(--gray-500)";
  const linkHover = isDark ? "#ffffff" : "var(--black)";
  const ctaBg = isDark ? "#ffffff" : "var(--black)";
  const ctaColor = isDark ? "var(--black)" : "var(--white)";
  const hamburgerColor = isDark ? "#ffffff" : "var(--black)";

  return (
    <>
      <nav
        className="nav-wrap"
        style={{
          position: "fixed",
          top: scrolled ? "12px" : 0,
          left: scrolled ? "12.5%" : 0,
          right: scrolled ? "12.5%" : 0,
          zIndex: 100,
          background: navBg,
          backdropFilter: scrolled ? "blur(16px)" : "none",
          border: navBorder,
          borderRadius: scrolled ? "20px" : "0px",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.10)" : "none",
          transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          className="nav-inner"
          style={{
            maxWidth: scrolled ? "none" : "1200px",
            margin: scrolled ? "0" : "0 auto",
            padding: scrolled ? "14px 24px" : "18px 56px",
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
                    color: linkColor,
                    textDecoration: "none",
                    fontWeight: 400,
                    letterSpacing: "-0.1px",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = linkHover)}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = linkColor)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right — desktop */}
          <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <LangToggle lang={lang} toggle={toggle} isDark={isDark} />
            <a
              href="#cta"
              style={{
                background: ctaBg,
                color: ctaColor,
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
            style={{ display: "none", alignItems: "center", gap: "10px" }}
            className="show-mobile-flex"
          >
            <LangToggle lang={lang} toggle={toggle} isDark={isDark} />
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
              {[
                menuOpen ? "translateY(6.5px) rotate(45deg)" : "none",
                "opacity",
                menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
              ].map((val, i) =>
                i === 1 ? (
                  <span key={i} style={{ display: "block", width: "20px", height: "1.5px", background: hamburgerColor, transition: "all 0.2s", opacity: menuOpen ? 0 : 1 }} />
                ) : (
                  <span key={i} style={{ display: "block", width: "20px", height: "1.5px", background: hamburgerColor, transition: "all 0.2s", transform: val as string }} />
                )
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: scrolled ? "80px" : "68px",
            left: "24px",
            right: "24px",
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

function LangToggle({ lang, toggle, isDark }: { lang: "en" | "id"; toggle: () => void; isDark: boolean }) {
  return (
    <button
      onClick={toggle}
      style={{
        display: "flex",
        alignItems: "center",
        background: isDark ? "rgba(255,255,255,0.10)" : "var(--gray-100)",
        border: isDark ? "1px solid rgba(255,255,255,0.15)" : "1px solid var(--gray-200)",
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
            background: lang === l ? (isDark ? "#ffffff" : "var(--black)") : "transparent",
            color: lang === l ? (isDark ? "var(--black)" : "var(--white)") : isDark ? "rgba(255,255,255,0.4)" : "var(--gray-400)",
            textTransform: "uppercase" as const,
          }}
        >
          {l}
        </span>
      ))}
    </button>
  );
}
