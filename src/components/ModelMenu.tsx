import { useRef, useState } from "react";
import { useOutsideClose } from "../lib/useOutsideClose";
import Toggle from "./Toggle";

export type Effort = "low" | "medium" | "high" | "max";

const EFFORT_OPTIONS: { key: Effort; title: string; description: string }[] = [
  { key: "low", title: "Low", description: "Quick answers for simple questions." },
  { key: "medium", title: "Medium", description: "Good for light, everyday tasks." },
  { key: "high", title: "High", description: "Balanced depth for regular work." },
  { key: "max", title: "Max", description: "The hardest problems. Takes the longest." },
];

interface ModelMenuProps {
  model: string;
  effort: Effort;
  onEffortChange: (e: Effort) => void;
  thinkingEnabled: boolean;
  onThinkingChange: (v: boolean) => void;
}

export default function ModelMenu({
  model,
  effort,
  onEffortChange,
  thinkingEnabled,
  onThinkingChange,
}: ModelMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClose(ref, () => setOpen(false));

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button type="button" className="model-pill" onClick={() => setOpen((v) => !v)}>
        {model}
        <ChevronDown />
      </button>

      {open && (
        <div className="menu-popover" style={{ right: 0, left: "auto", minWidth: 260 }} role="menu">
          <div className="menu-section-label">Model</div>
          <div className="menu-item" style={{ cursor: "default" }}>
            <span style={{ flex: 1 }}>{model}</span>
          </div>

          <div className="menu-divider" />
          <div className="menu-section-label">Effort</div>
          {EFFORT_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className="tool-access-option"
              role="menuitemradio"
              aria-checked={effort === opt.key}
              onClick={() => onEffortChange(opt.key)}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 500, fontSize: 13 }}>{opt.title}</span>
                {effort === opt.key && <CheckGlyph />}
              </div>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{opt.description}</span>
            </button>
          ))}

          <div className="menu-divider" />
          <div className="menu-row">
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>Thinking</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                Lets Caude think through harder tasks before answering.
              </div>
            </div>
            <Toggle checked={thinkingEnabled} onChange={onThinkingChange} />
          </div>
        </div>
      )}
    </div>
  );
}

function ChevronDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function CheckGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 13l4 4L19 7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
