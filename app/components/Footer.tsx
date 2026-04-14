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
      }}
    >
      <div
        className="stack-mobile center-mobile"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "44px 56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
      <img
        src="/logo.svg"
        alt="Retive"
        style={{ height: "24px", width: "auto", opacity: 0.5, filter: "invert(1)" }}
      />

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
      </div>
    </footer>
  );
}
