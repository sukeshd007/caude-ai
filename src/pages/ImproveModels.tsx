import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Toggle from "../components/Toggle";
import { useAuth } from "../context/AuthContext";

export default function ImproveModels() {
  const navigate = useNavigate();
  const { saveProfile } = useAuth();
  const [optedIn, setOptedIn] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleContinue() {
    setBusy(true);
    try {
      await saveProfile({ modelTrainingOptIn: optedIn, onboardingComplete: true });
      navigate("/chat");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h1 className="step-title">Help improve Caude</h1>
        <p className="step-subtitle">
          With this on, RUS Labs may use your chats to train and improve Caude's
          models. You can change this anytime in Settings → Privacy.
        </p>

        <div
          style={{
            display: "flex",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-between",
            padding: 14,
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
            background: "var(--surface)",
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 500 }}>Help improve Caude's models</span>
          <Toggle checked={optedIn} onChange={setOptedIn} />
        </div>

        <button className="btn btn-primary" onClick={handleContinue} disabled={busy}>
          Continue
        </button>
      </div>
    </div>
  );
}
