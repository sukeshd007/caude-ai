import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ConfirmDialog from "../components/ConfirmDialog";

export default function ProfileSettings() {
  const navigate = useNavigate();
  const { profile, saveProfile } = useAuth();
  const [displayName, setDisplayName] = useState(profile?.displayName ?? "");
  const [preferences, setPreferences] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  async function handleUpdateName() {
    if (!displayName.trim()) return;
    await saveProfile({ displayName: displayName.trim() });
  }

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Profile</h1>

      <div className="settings-page-body">
        <div className="field">
          <label htmlFor="name">What should Caude call you?</label>
          <input id="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        </div>
        <button type="button" className="add-content-btn" onClick={handleUpdateName}>
          Update profile
        </button>

        <div style={{ marginTop: 12 }}>
          <div className="settings-subpage-title">Personal preferences</div>
          <p className="settings-subpage-hint">
            Anything Caude should keep in mind when responding to you. Applies across all your chats.
          </p>
          <textarea
            className="dialog-textarea"
            rows={4}
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="e.g. Ask a clarifying question before giving a detailed answer"
          />
          <button type="button" className="add-content-btn">
            Save preferences
          </button>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="settings-subpage-title">Account actions</div>
          <button
            type="button"
            className="settings-row"
            style={{ color: "#d64545", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }}
            onClick={() => setDeleteOpen(true)}
          >
            <TrashGlyph />
            <span>Delete account</span>
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete account"
        message="This permanently deletes your account, chats, and projects. This can't be undone."
        confirmLabel="Delete account"
        onConfirm={() => setDeleteOpen(false)}
        onCancel={() => setDeleteOpen(false)}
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
function TrashGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
