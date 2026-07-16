import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Toggle from "../components/Toggle";

export default function ConnectorsSettings() {
  const navigate = useNavigate();
  const [discovery, setDiscovery] = useState(false);

  return (
    <div className="list-page">
      <div className="list-page-topbar" style={{ display: "flex", justifyContent: "space-between" }}>
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
        <button className="composer-icon-btn" aria-label="Browse connectors" onClick={() => navigate("/settings/connectors/browse")}>
          <PlusGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Connectors</h1>

      <div className="settings-page-body">
        <div className="settings-group">
          <div className="settings-row" style={{ cursor: "default", alignItems: "flex-start" }}>
            <span className="settings-row-text">
              <span className="settings-row-label">Connector discovery</span>
              <span className="settings-row-value">Let Caude suggest connectors from your directory when they'd help.</span>
            </span>
            <Toggle checked={discovery} onChange={setDiscovery} />
          </div>
        </div>

        <div className="list-empty-state" style={{ padding: "40px 0" }}>
          <p>No connectors added yet.</p>
          <button type="button" className="add-content-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={() => navigate("/settings/connectors/browse")}>
            Browse connectors
          </button>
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
function PlusGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
