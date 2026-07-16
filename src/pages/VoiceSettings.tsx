import { useState } from "react";
import { useNavigate } from "react-router-dom";

const VOICES = ["Warm", "Bright", "Calm", "Even", "Playful"];

export default function VoiceSettings() {
  const navigate = useNavigate();
  const [voice, setVoice] = useState("Warm");

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Voice</h1>

      <div className="settings-page-body">
        <div className="voice-picker">
          {VOICES.map((v) => (
            <button
              key={v}
              type="button"
              className="voice-card"
              style={{ borderColor: voice === v ? "var(--accent)" : "var(--border)" }}
              onClick={() => setVoice(v)}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="settings-group" style={{ marginTop: 16 }}>
          <button type="button" className="settings-row">
            <span className="settings-row-text">
              <span className="settings-row-label">Language</span>
            </span>
            <span className="settings-row-value">English</span>
          </button>
          <button type="button" className="settings-row">
            <span className="settings-row-text">
              <span className="settings-row-label">Pace</span>
            </span>
            <span className="settings-row-value">Normal</span>
          </button>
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
