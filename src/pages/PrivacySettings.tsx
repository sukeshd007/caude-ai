import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Toggle from "../components/Toggle";

export default function PrivacySettings() {
  const navigate = useNavigate();
  const { profile, saveProfile } = useAuth();

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Privacy</h1>

      <div className="settings-page-body">
        <div>
          <div className="settings-subpage-title">Data privacy</div>
          <p className="settings-subpage-hint">
            RUS Labs aims for clear, transparent data practices. See the{" "}
            <a href="/privacy" style={{ color: "var(--text)" }}>
              Privacy Policy
            </a>{" "}
            for details on how your information is handled.
          </p>
        </div>

        <div className="settings-row" style={{ cursor: "default", alignItems: "flex-start", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)" }}>
          <span className="settings-row-text">
            <span className="settings-row-label">Help improve Caude's models</span>
            <span className="settings-row-value">
              Allow your chats to be used to train and improve Caude's models.
            </span>
          </span>
          <Toggle
            checked={profile?.modelTrainingOptIn ?? false}
            onChange={(v) => saveProfile({ modelTrainingOptIn: v })}
          />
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
