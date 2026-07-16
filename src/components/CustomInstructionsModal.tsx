import { useState } from "react";

interface CustomInstructionsModalProps {
  open: boolean;
  projectName: string;
  initialValue: string;
  onSave: (value: string) => void;
  onCancel: () => void;
}

export default function CustomInstructionsModal({
  open,
  projectName,
  initialValue,
  onSave,
  onCancel,
}: CustomInstructionsModalProps) {
  const [value, setValue] = useState(initialValue);

  if (!open) return null;

  return (
    <div className="dialog-scrim" onClick={onCancel}>
      <div className="dialog-card" style={{ maxWidth: 440 }} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h2 className="dialog-title">Custom instructions</h2>
        <p className="dialog-message">
          Tell Caude how to behave in every chat inside {projectName}.
        </p>
        <textarea
          className="dialog-textarea"
          rows={5}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. Keep a professional tone, favor concise answers, assume I'm a senior developer…"
          autoFocus
        />
        <div className="dialog-actions">
          <button type="button" className="dialog-btn" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="button"
            className="dialog-btn"
            style={{ fontWeight: 600, color: "var(--accent)" }}
            onClick={() => onSave(value.trim())}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
