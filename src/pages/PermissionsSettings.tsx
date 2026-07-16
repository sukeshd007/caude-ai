import { useNavigate } from "react-router-dom";

const PERMISSIONS = [
  { id: "location", title: "Location", hint: "Turn on location access in your system settings to use it here." },
  { id: "calendar", title: "Calendar", hint: "Turn on calendar access in your system settings to use it here." },
];

export default function PermissionsSettings() {
  const navigate = useNavigate();

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Permissions</h1>

      <div className="settings-page-body">
        <div className="settings-group">
          {PERMISSIONS.map((p) => (
            <div key={p.id} className="settings-row" style={{ cursor: "default", alignItems: "flex-start" }}>
              <span className="settings-row-text">
                <span className="settings-row-label">{p.title}</span>
                <span className="settings-row-value">{p.hint}</span>
              </span>
              <button type="button" className="permission-settings-link" onClick={() => {}}>
                Settings <ExternalGlyph />
              </button>
            </div>
          ))}
        </div>
      </div>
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
function ExternalGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
