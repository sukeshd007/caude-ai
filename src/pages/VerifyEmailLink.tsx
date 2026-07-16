import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isEmailOtpLink, completeEmailOtp } from "../lib/firebase";

export default function VerifyEmailLink() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = window.location.href;
    if (!isEmailOtpLink(url)) {
      setError("This link isn't valid or has expired.");
      return;
    }
    let email = window.localStorage.getItem("caude-pending-email");
    if (!email) {
      email = window.prompt("Confirm the email you signed in with:");
    }
    if (!email) {
      setError("We need your email to finish signing in.");
      return;
    }
    completeEmailOtp(email, url)
      .then(() => {
        window.localStorage.removeItem("caude-pending-email");
        navigate("/onboarding/account");
      })
      .catch(() => setError("That link isn't valid or has expired."));
  }, [navigate]);

  return (
    <div className="auth-shell">
      <div className="auth-card" style={{ alignItems: "center", textAlign: "center" }}>
        <p className="step-subtitle">{error ?? "Finishing sign-in…"}</p>
      </div>
    </div>
  );
}
