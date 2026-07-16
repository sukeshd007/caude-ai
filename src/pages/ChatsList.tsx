import { useNavigate } from "react-router-dom";

const MOCK_CHATS = [
  { id: "1", title: "Untitled chat", updated: "Just now" },
];

export default function ChatsList() {
  const navigate = useNavigate();

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>

      <h1 className="list-page-title">Chats</h1>

      <div className="field" style={{ padding: "0 20px" }}>
        <input placeholder="Search chats" />
      </div>

      <div className="list-page-items">
        {MOCK_CHATS.map((c) => (
          <button key={c.id} type="button" className="list-row" onClick={() => navigate(`/chat/${c.id}`)}>
            <span className="list-row-title">{c.title}</span>
            <span className="list-row-meta">{c.updated}</span>
          </button>
        ))}
      </div>

      <button type="button" className="fab" onClick={() => navigate("/chat")}>
        <PlusGlyph /> New chat
      </button>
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
function PlusGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
