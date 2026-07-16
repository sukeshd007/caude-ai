import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { startCheckout, PlanId } from "../lib/razorpay";

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
}

type MaxTier = "5x" | "20x";

export default function UpgradeModal({ open, onClose }: UpgradeModalProps) {
  const { user, profile, refreshProfile } = useAuth();
  const [maxTier, setMaxTier] = useState<MaxTier>("5x");
  const [payingPlan, setPayingPlan] = useState<PlanId | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successPlan, setSuccessPlan] = useState<string | null>(null);

  if (!open) return null;

  function handleUpgrade(planId: PlanId, label: string) {
    if (!user) return;
    setError(null);
    setPayingPlan(planId);
    startCheckout({
      planId,
      name: profile?.displayName ?? "Caude",
      email: user.email,
      onSuccess: async () => {
        setPayingPlan(null);
        setSuccessPlan(label);
        await refreshProfile();
      },
      onError: (message) => {
        setPayingPlan(null);
        setError(message);
      },
    });
  }

  return (
    <div className="dialog-scrim" onClick={onClose}>
      <div className="dialog-card upgrade-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="upgrade-close" aria-label="Close" onClick={onClose}>
          <CloseGlyph />
        </button>
        <h2 className="dialog-title" style={{ textAlign: "center", fontSize: 24 }}>
          Get more from Caude
        </h2>
        <p className="dialog-message" style={{ textAlign: "center" }}>
          Pick the plan that fits how you work.
        </p>

        {successPlan && (
          <p className="dialog-message" style={{ textAlign: "center", color: "var(--accent)" }}>
            You're on {successPlan} now. Enjoy the extra room.
          </p>
        )}
        {error && (
          <p className="dialog-message" style={{ textAlign: "center", color: "#d64545" }}>
            {error}
          </p>
        )}

        <div className="plan-card">
          <div className="plan-name">Plus</div>
          <div className="plan-tagline">More room for everyday work</div>
          <div className="plan-price-box">
            <div className="plan-price">₹1,999.00</div>
            <div className="plan-price-sub">Billed monthly</div>
          </div>
          <button
            type="button"
            className="add-content-btn"
            style={{ marginTop: 12 }}
            disabled={payingPlan !== null}
            onClick={() => handleUpgrade("plus", "Plus")}
          >
            {payingPlan === "plus" ? "Opening checkout…" : "Get Plus"}
          </button>
          <div className="plan-features">
            <div className="plan-features-title">Everything in Free, plus:</div>
            <PlanFeature label="Higher message limits" />
            <PlanFeature label="Access to every Caude model" />
            <PlanFeature label="Unlimited projects" />
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-name">Studio</div>
          <div className="plan-tagline">For heavy, sustained use</div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              className={`plan-price-box plan-price-option ${maxTier === "5x" ? "plan-price-option-active" : ""}`}
              onClick={() => setMaxTier("5x")}
            >
              <div className="plan-price">₹8,299.00</div>
              <div className="plan-price-sub">5x the usage of Plus</div>
            </button>
            <button
              type="button"
              className={`plan-price-box plan-price-option ${maxTier === "20x" ? "plan-price-option-active" : ""}`}
              onClick={() => setMaxTier("20x")}
            >
              <div className="plan-price">₹16,599.00</div>
              <div className="plan-price-sub">20x the usage of Plus</div>
            </button>
          </div>
          <button
            type="button"
            className="add-content-btn"
            style={{ marginTop: 12 }}
            disabled={payingPlan !== null}
            onClick={() => handleUpgrade(maxTier === "5x" ? "studio_5x" : "studio_20x", "Studio")}
          >
            {payingPlan?.startsWith("studio") ? "Opening checkout…" : "Get Studio"}
          </button>
          <div className="plan-features">
            <div className="plan-features-title">Everything in Plus, plus:</div>
            <PlanFeature label="Priority access at peak times" />
            <PlanFeature label="Early access to new features" />
          </div>
        </div>

        <p className="plan-fineprint">Prices shown are placeholders — set your real pricing before launch.</p>
      </div>
    </div>
  );
}

function PlanFeature({ label }: { label: string }) {
  return (
    <div className="plan-feature">
      <CheckGlyph /> {label}
    </div>
  );
}

function CloseGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function CheckGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)" }}>
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
