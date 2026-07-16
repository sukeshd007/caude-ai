import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NameSetup() {
  const navigate = useNavigate();
  const { saveProfile } = useAuth();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    try {
      await saveProfile({ displayName: name.trim() });
      navigate("/onboarding/improve-models");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h1 className="step-title">What should we call you?</h1>
        <p className="step-subtitle">Caude will use this to refer to you.</p>
        <form onSubmit={handleContinue} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="field">
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              maxLength={80}
            />
          </div>
          <button className="btn btn-primary" type="submit" disabled={!name.trim() || busy}>
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
