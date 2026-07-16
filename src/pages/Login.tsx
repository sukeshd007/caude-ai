import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithGoogle,
  signInWithPassword,
  signUpWithPassword,
  sendEmailOtp,
} from "../lib/firebase";

type Mode = "choose" | "password" | "link";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("choose");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isNewAccount, setIsNewAccount] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleGoogle() {
    setError(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      navigate("/onboarding/account");
    } catch (e: any) {
      setError(e.message ?? "Couldn't sign in with Google. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (isNewAccount) {
        await signUpWithPassword(email, password);
      } else {
        await signInWithPassword(email, password);
      }
      navigate("/onboarding/account");
    } catch (e: any) {
      setError(e.message ?? "Something went wrong. Check your details and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLinkSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await sendEmailOtp(email);
      navigate(`/check-email?email=${encodeURIComponent(email)}`);
    } catch (e: any) {
      setError(e.message ?? "Couldn't send that email. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="wordmark">
          <span className="wordmark-mark" />
          Caude
        </div>

        {mode === "choose" && (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <button className="btn" onClick={handleGoogle} disabled={busy}>
                <GoogleGlyph />
                Continue with Google
              </button>
            </div>

            <div className="divider-row">or</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <button className="btn" onClick={() => setMode("password")}>
                Continue with email and password
              </button>
              <button className="btn" onClick={() => setMode("link")}>
                Email me a sign-in link
              </button>
            </div>
          </>
        )}

        {mode === "password" && (
          <form onSubmit={handlePasswordSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
              />
            </div>
            {error && <ErrorText text={error} />}
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {isNewAccount ? "Create account" : "Sign in"}
            </button>
            <button
              type="button"
              className="btn"
              style={{ border: "none", background: "transparent" }}
              onClick={() => setIsNewAccount((v) => !v)}
            >
              {isNewAccount ? "Already have an account? Sign in" : "New here? Create an account"}
            </button>
            <BackLink onClick={() => setMode("choose")} />
          </form>
        )}

        {mode === "link" && (
          <form onSubmit={handleLinkSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="field">
              <label htmlFor="email-link">Email</label>
              <input
                id="email-link"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            {error && <ErrorText text={error} />}
            <button className="btn btn-primary" type="submit" disabled={busy}>
              Send sign-in link
            </button>
            <BackLink onClick={() => setMode("choose")} />
          </form>
        )}

        <p className="legal-line">
          By continuing, you agree to RUS Labs's{" "}
          <a href="/terms">Terms and Conditions</a>, and acknowledge their{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: "none",
        background: "transparent",
        color: "var(--text-muted)",
        fontSize: 13,
        cursor: "pointer",
        padding: 0,
      }}
    >
      ← Back
    </button>
  );
}

function ErrorText({ text }: { text: string }) {
  return <p style={{ color: "#d64545", fontSize: 13, margin: 0 }}>{text}</p>;
}

function GoogleGlyph() {
  return (
    <svg className="btn-icon" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47c-.28 1.5-1.13 2.78-2.4 3.63v3.02h3.89c2.27-2.09 3.56-5.17 3.56-8.84z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.89-3.02c-1.08.72-2.46 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.27v3.11C3.25 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29a7.2 7.2 0 010-4.58V6.6H1.27a12 12 0 000 10.8l4.02-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.27 6.6l4.02 3.11C6.23 6.88 8.88 4.77 12 4.77z"
      />
    </svg>
  );
}
