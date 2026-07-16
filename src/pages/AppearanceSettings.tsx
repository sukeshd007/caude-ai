import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeSwitcher from "../components/ThemeSwitcher";

type FontStyle = "default" | "serif";

export default function AppearanceSettings() {
  const navigate = useNavigate();
  const [fontStyle, setFontStyle] = useState<FontStyle>(
    (localStorage.getItem("caude-font") as FontStyle) || "default"
  );

  useEffect(() => {
    if (fontStyle === "serif") {
      document.documentElement.setAttribute("data-font", "serif");
    } else {
      document.documentElement.removeAttribute("data-font");
    }
    localStorage.setItem("caude-font", fontStyle);
  }, [fontStyle]);

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Appearance</h1>

      <div className="settings-page-body">
        <div>
          <div className="settings-subpage-title">Color mode</div>
          <ThemeSwitcher />
        </div>

        <div style={{ marginTop: 8 }}>
          <div className="settings-subpage-title">Font style</div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              className="swatch-btn"
              style={{ borderColor: fontStyle === "default" ? "var(--accent)" : "var(--border)", width: 90 }}
              onClick={() => setFontStyle("default")}
            >
              <span style={{ fontSize: 13 }}>Default</span>
            </button>
            <button
              type="button"
              className="swatch-btn"
              style={{ borderColor: fontStyle === "serif" ? "var(--accent)" : "var(--border)", width: 90 }}
              onClick={() => setFontStyle("serif")}
            >
              <span style={{ fontSize: 13, fontFamily: "Georgia, serif" }}>Serif</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
