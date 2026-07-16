import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UpgradeModal from "../components/UpgradeModal";

export default function BillingSettings() {
  const navigate = useNavigate();
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Billing</h1>

      <div className="settings-page-body">
        <div className="settings-group">
          <div className="settings-row" style={{ cursor: "default" }}>
            <span className="settings-row-text">
              <span className="settings-row-label">Account plan</span>
            </span>
            <span className="settings-row-value">Free</span>
          </div>
        </div>

        <div className="settings-upgrade-card">
          <div className="settings-upgrade-title">Want more from Caude?</div>
          <div className="settings-upgrade-sub">Upgrade for higher limits and more capabilities.</div>
          <button type="button" className="add-content-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={() => setUpgradeOpen(true)}>
            Upgrade
          </button>
        </div>
      </div>

      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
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
