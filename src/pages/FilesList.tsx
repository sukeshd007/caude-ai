import { useNavigate } from "react-router-dom";

export default function FilesList() {
  const navigate = useNavigate();

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>

      <h1 className="list-page-title">Files</h1>

      <div className="list-empty-state">
        <FileGlyph />
        <p>Files you upload or attach in chat will show up here.</p>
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
function FileGlyph() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)" }}>
      <path d="M6 3h8l5 5v13H6V3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
