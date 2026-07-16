import { useNavigate, useSearchParams } from "react-router-dom";

export default function CheckEmail() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const email = params.get("email") ?? "";

  return (
    <div className="auth-shell">
      <div className="auth-card" style={{ alignItems: "center", textAlign: "center" }}>
        <EnvelopeGlyph />
        <h1 className="step-title">Check your email to finish signing in</h1>
        <p className="step-subtitle">We sent an email to {email || "your address"}.</p>
        <button
          className="btn"
          style={{ marginTop: 8 }}
          onClick={() => navigate("/login")}
        >
          Change email address
        </button>
      </div>
    </div>
  );
}

function EnvelopeGlyph() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" style={{ color: "var(--accent)" }}>
      <rect x="2" y="5" width="20" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
