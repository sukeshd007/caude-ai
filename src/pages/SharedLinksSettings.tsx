import { useNavigate } from "react-router-dom";

export default function SharedLinksSettings() {
  const navigate = useNavigate();

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Shared links</h1>

      <div className="list-empty-state">
        <LinkGlyph />
        <p>You haven't shared a link yet. Once you share a chat, it'll show up here.</p>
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
function LinkGlyph() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)" }}>
      <path d="M9 15l6-6M8 13l-2 2a3 3 0 004 4l2-2M16 11l2-2a3 3 0 00-4-4l-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
