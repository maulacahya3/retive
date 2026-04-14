"use client";

import { useEffect, useState } from "react";
import { useLang } from "../context/LanguageContext";

const copy = {
  en: {
    text: "We use cookies to improve your experience.",
    accept: "Accept",
    decline: "Decline",
  },
  id: {
    text: "Kami menggunakan cookies untuk meningkatkan pengalamanmu.",
    accept: "Terima",
    decline: "Tolak",
  },
};

export default function CookieBanner() {
  const { lang } = useLang();
  const tx = copy[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("retive_cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("retive_cookie_consent", "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem("retive_cookie_consent", "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "12px 16px 12px 20px",
        borderRadius: "100px",
        background: "rgba(255, 255, 255, 0.72)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.5)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06)",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          fontSize: "13px",
          color: "var(--gray-600)",
          fontWeight: 400,
        }}
      >
        {tx.text}
      </span>

      <div style={{ display: "flex", gap: "6px" }}>
        <button
          onClick={decline}
          style={{
            fontSize: "12px",
            fontWeight: 500,
            color: "var(--gray-400)",
            background: "transparent",
            border: "none",
            padding: "6px 12px",
            borderRadius: "100px",
            cursor: "pointer",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "var(--gray-600)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "var(--gray-400)")
          }
        >
          {tx.decline}
        </button>
        <button
          onClick={accept}
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--white)",
            background: "var(--black)",
            border: "none",
            padding: "6px 16px",
            borderRadius: "100px",
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.opacity = "0.8")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.opacity = "1")
          }
        >
          {tx.accept}
        </button>
      </div>
    </div>
  );
}
