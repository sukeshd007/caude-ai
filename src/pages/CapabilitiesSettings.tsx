import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Toggle from "../components/Toggle";
import { ToolAccessMode } from "../components/AttachMenu";

export default function CapabilitiesSettings() {
  const navigate = useNavigate();
  const [webSearch, setWebSearch] = useState(true);
  const [fileCreation, setFileCreation] = useState(true);
  const [autoSwitchModel, setAutoSwitchModel] = useState(true);
  const [memory, setMemory] = useState(true);
  const [toolAccess, setToolAccess] = useState<ToolAccessMode>("auto");

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>
      <h1 className="list-page-title">Capabilities</h1>

      <div className="settings-page-body">
        <div className="settings-group">
          <ToggleRow
            title="Web search"
            hint="Let Caude search the web on its own when a question needs current information."
            checked={webSearch}
            onChange={setWebSearch}
          />
          <ToggleRow
            title="Code execution & file creation"
            hint="Let Caude run code and create documents, spreadsheets, and slides."
            checked={fileCreation}
            onChange={setFileCreation}
          />
          <ToggleRow
            title="Switch models if a message is flagged"
            hint="If a safety check flags a message, automatically retry with a different model instead of pausing the chat."
            checked={autoSwitchModel}
            onChange={setAutoSwitchModel}
          />
        </div>

        <div className="settings-group">
          <ToggleRow
            title="Memory"
            hint="Let Caude remember details across your chats to personalize future answers."
            checked={memory}
            onChange={setMemory}
          />
          <button type="button" className="settings-row" onClick={() => {}}>
            <span className="settings-row-text">
              <span className="settings-row-label">Your memory</span>
              <span className="settings-row-value">See and manage what Caude remembers</span>
            </span>
            <ChevronGlyph />
          </button>
        </div>

        <div>
          <div className="settings-subpage-title">Default tool access</div>
          <p className="settings-subpage-hint">
            How eagerly Caude loads tools by default. You can still change this per chat.
          </p>
          <div className="settings-group">
            <ToolTierRow
              title="Auto"
              hint="Caude decides what's needed for each message."
              active={toolAccess === "auto"}
              onClick={() => setToolAccess("auto")}
            />
            <ToolTierRow
              title="On demand"
              hint="Loads tools only when needed. More messages, lower accuracy."
              active={toolAccess === "on-demand"}
              onClick={() => setToolAccess("on-demand")}
            />
            <ToolTierRow
              title="Always available"
              hint="Ready from the start. Fewer messages, better accuracy."
              active={toolAccess === "always"}
              onClick={() => setToolAccess("always")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  title,
  hint,
  checked,
  onChange,
}: {
  title: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="settings-row" style={{ cursor: "default", alignItems: "flex-start" }}>
      <span className="settings-row-text">
        <span className="settings-row-label">{title}</span>
        <span className="settings-row-value">{hint}</span>
      </span>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

function ToolTierRow({
  title,
  hint,
  active,
  onClick,
}: {
  title: string;
  hint: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" className="settings-row" onClick={onClick} style={{ alignItems: "flex-start" }}>
      <span className="settings-row-text">
        <span className="settings-row-label" style={active ? { color: "var(--accent)", fontWeight: 600 } : undefined}>
          {title}
        </span>
        <span className="settings-row-value">{hint}</span>
      </span>
      {active && <CheckGlyph />}
    </button>
  );
}

function BackGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)" }}>
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function CheckGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 13l4 4L19 7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
