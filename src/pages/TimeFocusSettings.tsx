import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function TimeFocusSettings() {
  const navigate = useNavigate();
  const [activeDays, setActiveDays] = useState<boolean[]>(Array(7).fill(false));

  function toggleDay(i: number) {
    setActiveDays((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  }

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Time & focus</h1>

      <div className="settings-page-body">
        <div>
          <div className="settings-subpage-title">Break reminders</div>
          <p className="settings-subpage-hint">
            Get a nudge to step away from Caude after a while. You can snooze or turn this off anytime.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <div className="field" style={{ flex: 1 }}>
              <input placeholder="Start time" />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <input placeholder="End time" />
            </div>
          </div>
        </div>

        <div style={{ marginTop: 8 }}>
          <div className="settings-subpage-title">Quiet hours</div>
          <p className="settings-subpage-hint">
            Set days when Caude reminds you to take a break sooner. You can dismiss or adjust anytime.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            {DAYS.map((d, i) => (
              <button
                key={i}
                type="button"
                className="day-pill"
                style={activeDays[i] ? { background: "var(--accent)", color: "var(--accent-text)" } : undefined}
                onClick={() => toggleDay(i)}
              >
                {d}
              </button>
            ))}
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
