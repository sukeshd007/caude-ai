import { useState } from "react";

interface MessageActionsProps {
  text: string;
  role: "user" | "assistant";
  onRetry?: () => void;
  onFeedback?: (feedback: "like" | "dislike") => void;
}

export default function MessageActions({ text, role, onRetry, onFeedback }: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<"like" | "dislike" | null>(null);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {
        // fall through to clipboard
      }
    }
    await navigator.clipboard.writeText(text);
  }

  function handleFeedback(value: "like" | "dislike") {
    const next = feedback === value ? null : value;
    setFeedback(next);
    if (next) onFeedback?.(next);
  }

  return (
    <div className="message-actions">
      <button type="button" className="message-action-btn" aria-label="Copy" onClick={handleCopy}>
        {copied ? <CheckGlyph /> : <CopyGlyph />}
      </button>
      <button type="button" className="message-action-btn" aria-label="Share" onClick={handleShare}>
        <ShareGlyph />
      </button>
      {role === "assistant" && (
        <>
          <button
            type="button"
            className="message-action-btn"
            aria-label="Good response"
            style={feedback === "like" ? { color: "var(--accent)" } : undefined}
            onClick={() => handleFeedback("like")}
          >
            <ThumbUpGlyph />
          </button>
          <button
            type="button"
            className="message-action-btn"
            aria-label="Bad response"
            style={feedback === "dislike" ? { color: "#d64545" } : undefined}
            onClick={() => handleFeedback("dislike")}
          >
            <ThumbDownGlyph />
          </button>
          {onRetry && (
            <button type="button" className="message-action-btn" aria-label="Retry" onClick={onRetry}>
              <RetryGlyph />
            </button>
          )}
        </>
      )}
    </div>
  );
}

function CopyGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <rect x="9" y="9" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 15V5a2 2 0 012-2h10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
function CheckGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ShareGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path d="M6 12l12-7v5c-6 0-9 2-12 9 0-4 0-6 0-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function ThumbUpGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 11v9H4v-9h3zm0 0l3.5-7a2 2 0 013.6 1.2L13.5 9H19a2 2 0 012 2.3l-1.3 7A2 2 0 0117.7 20H7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ThumbDownGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path
        d="M17 13V4h3v9h-3zm0 0l-3.5 7a2 2 0 01-3.6-1.2L10.5 15H5a2 2 0 01-2-2.3l1.3-7A2 2 0 016.3 4H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function RetryGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 4v5h5M20 20v-5h-5M5 9a8 8 0 0113.7-3.5L20 8M19 15a8 8 0 01-13.7 3.5L4 16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
