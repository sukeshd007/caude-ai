import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import SettingsRow from "../components/SettingsRow";
import LegalMenu from "../components/LegalMenu";
import UpgradeModal from "../components/UpgradeModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Toggle from "../components/Toggle";

export default function Settings() {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [hapticFeedback, setHapticFeedback] = useState(true);

  async function handleLogout() {
    setLogoutConfirmOpen(false);
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div className="list-page">
      <div className="list-page-topbar" style={{ display: "flex", justifyContent: "space-between" }}>
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
        <LegalMenu />
      </div>

      <h1 className="list-page-title">Settings</h1>

      <div className="settings-page-body">
        <div className="settings-account-card">
          <span>{profile?.email}</span>
          <span className="badge-pill" style={{ background: "var(--text)", color: "var(--bg)", border: "none" }}>
            Free
          </span>
        </div>

        <div className="settings-upgrade-card">
          <div className="settings-upgrade-title">Want more from Caude?</div>
          <div className="settings-upgrade-sub">Upgrade for higher limits and more capabilities.</div>
          <button type="button" className="add-content-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={() => setUpgradeOpen(true)}>
            Upgrade
          </button>
        </div>

        <div className="settings-group">
          <SettingsRow icon={<UserGlyph />} label="Profile" onClick={() => navigate("/settings/profile")} />
          <SettingsRow icon={<DollarGlyph />} label="Billing" onClick={() => navigate("/settings/billing")} />
        </div>

        <div className="settings-group">
          <SettingsRow
            icon={<SlidersGlyph />}
            label="Capabilities"
            value="4 enabled"
            onClick={() => navigate("/settings/capabilities")}
          />
          <SettingsRow icon={<ConnectorGlyph />} label="Connectors" onClick={() => navigate("/settings/connectors")} />
          <SettingsRow icon={<PermissionGlyph />} label="Permissions" onClick={() => navigate("/settings/permissions")} />
        </div>

        <div className="settings-group">
          <SettingsRow icon={<AppearanceGlyph />} label="Appearance" onClick={() => navigate("/settings/appearance")} />
          <SettingsRow icon={<VoiceGlyph />} label="Voice" onClick={() => navigate("/settings/voice")} />
          <SettingsRow
            icon={<HapticGlyph />}
            label="Haptic feedback"
            trailing={<Toggle checked={hapticFeedback} onChange={setHapticFeedback} />}
          />
        </div>

        <div className="settings-group">
          <SettingsRow icon={<ClockGlyph />} label="Time & focus" onClick={() => navigate("/settings/time-focus")} />
          <SettingsRow icon={<ShieldGlyph />} label="Privacy" onClick={() => navigate("/settings/privacy")} />
          <SettingsRow icon={<LinkGlyph />} label="Shared links" onClick={() => navigate("/settings/shared-links")} />
        </div>

        <div className="settings-group">
          <SettingsRow icon={<LogoutGlyph />} label="Log out" onClick={() => setLogoutConfirmOpen(true)} danger />
        </div>
      </div>

      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
      <ConfirmDialog
        open={logoutConfirmOpen}
        title="Log out"
        message="Are you sure you want to log out?"
        confirmLabel="Log out"
        onConfirm={handleLogout}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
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
function UserGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 20c1.5-4 4.5-6 7-6s5.5 2 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function DollarGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 6.5v11M15 9.2c0-1.2-1.3-2.2-3-2.2s-3 1-3 2.4c0 3 6 1.4 6 4.4 0 1.4-1.3 2.4-3 2.4s-3-1-3-2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function SlidersGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 5v6M5 15v4M12 5v3M12 12v7M19 5v10M19 19v0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="5" cy="13" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="19" cy="17" r="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
function ConnectorGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M8 15l8-8M9.5 5.5L12 3a3 3 0 014 4l-2.5 2.5M14.5 18.5L12 21a3 3 0 01-4-4l2.5-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function PermissionGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="9.5" cy="9" r="1.4" fill="currentColor" />
      <path d="M8 15h8M8 18h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function AppearanceGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 3a9 9 0 000 18 3 3 0 003-3 2 2 0 012-2h1a3 3 0 003-3c0-5.5-4.5-10-9-10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="8" cy="11" r="1" fill="currentColor" />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
      <circle cx="16" cy="11" r="1" fill="currentColor" />
    </svg>
  );
}
function VoiceGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 12v1M8 9v7M12 6v13M16 9v7M20 12v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function HapticGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
function ClockGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ShieldGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function LinkGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M9 15l6-6M8 13l-2 2a3 3 0 004 4l2-2M16 11l2-2a3 3 0 00-4-4l-2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function LogoutGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M9 4H6a2 2 0 00-2 2v12a2 2 0 002 2h3M16 16l4-4-4-4M20 12H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
