"use client";

import { useLang } from "../context/LanguageContext";
import { t } from "../translations";

export default function Footer() {
  const { lang } = useLang();
  const tx = t[lang].footer;

  return (
    <footer
      style={{
        background: "var(--black)",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        padding: "44px 56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "20px",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "18px",
          color: "rgba(255,255,255,0.6)",
        }}
      >
        Retive
      </span>

      <ul
        style={{
          display: "flex",
          gap: "28px",
          listStyle: "none",
          flexWrap: "wrap",
        }}
      >
        {tx.links.map((item) => (
          <li key={item}>
            <a
              href="#"
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.3)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(255,255,255,0.7)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(255,255,255,0.3)")
              }
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.2)" }}>
        {tx.copy}
      </span>
    </footer>
  );
}
