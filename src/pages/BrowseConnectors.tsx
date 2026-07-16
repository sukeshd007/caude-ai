import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ConnectorEntry {
  id: string;
  name: string;
  description: string;
  category: "Code" | "Communication" | "Data" | "Design";
  connected?: boolean;
}

const CONNECTORS: ConnectorEntry[] = [
  { id: "gmail", name: "Gmail", description: "Draft replies, summarize threads, and search your inbox.", category: "Communication" },
  { id: "gdrive", name: "Google Drive", description: "Find and reference your documents and spreadsheets.", category: "Data" },
  { id: "figma", name: "Figma", description: "Pull design context straight into your chats.", category: "Design" },
  { id: "slack", name: "Slack", description: "Search channels and draft messages.", category: "Communication" },
  { id: "github", name: "GitHub", description: "Look up issues, PRs, and repository files.", category: "Code" },
  { id: "notion", name: "Notion", description: "Search and reference your workspace pages.", category: "Data" },
];

const CATEGORIES = ["All", "Code", "Communication", "Data", "Design"] as const;

export default function BrowseConnectors() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = CONNECTORS.filter((c) => {
    const matchesQuery = c.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || c.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Browse connectors</h1>

      <div className="field" style={{ padding: "0 20px" }}>
        <input placeholder="Search connectors" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="connector-tabs">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`mode-tab ${category === c ? "mode-tab-active" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="settings-page-body">
        {filtered.map((c) => (
          <div key={c.id} className="connector-row">
            <div className="connector-icon">{c.name.charAt(0)}</div>
            <div style={{ flex: 1 }}>
              <div className="settings-row-label">{c.name}</div>
              <div className="settings-row-value">{c.description}</div>
            </div>
            <button type="button" className="add-content-btn" style={{ width: "auto", padding: "8px 16px" }}>
              Connect
            </button>
          </div>
        ))}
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
