import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Toggle from "../components/Toggle";
import { useAuth } from "../context/AuthContext";

export default function AccountSetup() {
  const navigate = useNavigate();
  const { saveProfile } = useAuth();
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [consentedToDataUse, setConsentedToDataUse] = useState(false);
  const [busy, setBusy] = useState(false);

  const canContinue = agreedToTerms && consentedToDataUse;

  async function handleContinue() {
    setBusy(true);
    try {
      await saveProfile({ agreedToTerms, consentedToDataUse });
      navigate("/onboarding/name");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h1 className="step-title">Let's set up your account</h1>
        <p className="step-subtitle">A couple of things to confirm before you get started.</p>

        <ConsentRow
          checked={agreedToTerms}
          onChange={setAgreedToTerms}
          text={
            <>
              I agree to RUS Labs's <a href="/terms">Terms and Conditions</a> and{" "}
              <a href="/privacy">Privacy Policy</a>, and confirm that I am at least 13
              years of age.
            </>
          }
        />

        <ConsentRow
          checked={consentedToDataUse}
          onChange={setConsentedToDataUse}
          text={
            <>
              I consent to the collection and use of my personal information as
              described in the <a href="/privacy">Privacy Policy</a>.
            </>
          }
        />

        <button className="btn btn-primary" disabled={!canContinue || busy} onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}

function ConsentRow({
  checked,
  onChange,
  text,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  text: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        padding: 14,
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border)",
        background: "var(--surface)",
      }}
    >
      <div style={{ flex: 1, fontSize: 13, lineHeight: 1.5 }}>{text}</div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}
