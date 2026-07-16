import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AttachMenu, { ToolAccessMode } from "../components/AttachMenu";
import ModelMenu, { Effort } from "../components/ModelMenu";
import Sidebar from "../components/Sidebar";
import ChatOptionsMenu from "../components/ChatOptionsMenu";
import MessageContent from "../components/MessageContent";
import MessageActions from "../components/MessageActions";
import { uploadToCloudinary } from "../lib/cloudinary";
import { sendChatMessage } from "../lib/chatApi";
import { recordFeedback } from "../lib/feedback";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  pending?: boolean;
  error?: boolean;
}

function timeOfDayGreeting() {
  const hour = new Date().getHours();
  if (hour < 5) return "Up late";
  if (hour < 12) return "Morning";
  if (hour < 17) return "Afternoon";
  if (hour < 21) return "Evening";
  return "Evening";
}

export default function Chat() {
  const { profile, user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const [toolAccess, setToolAccess] = useState<ToolAccessMode>("auto");
  const [effort, setEffort] = useState<Effort>("high");
  const [thinkingEnabled, setThinkingEnabled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatTitle, setChatTitle] = useState("Untitled chat");
  const [starred, setStarred] = useState(false);
  const [sending, setSending] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const recentChats = [{ id: "1", title: chatTitle }];

  const firstName = profile?.displayName?.split(" ")[0] ?? "there";

  async function runAssistantReply(history: Message[]) {
    setSending(true);
    const pendingId = crypto.randomUUID();
    setMessages((prev) => [...prev, { id: pendingId, role: "assistant", text: "", pending: true }]);

    try {
      const reply = await sendChatMessage(
        history.map((m) => ({ role: m.role, content: m.text }))
      );
      setMessages((prev) =>
        prev.map((m) => (m.id === pendingId ? { ...m, text: reply, pending: false } : m))
      );
    } catch (err: any) {
      const message =
        err?.message ??
        "Apex 1.0 couldn't respond right now. Try again in a moment.";
      setMessages((prev) =>
        prev.map((m) => (m.id === pendingId ? { ...m, text: message, pending: false, error: true } : m))
      );
    } finally {
      setSending(false);
    }
  }

  function handleSend() {
    const text = draft.trim();
    if (!text || sending) return;
    const userMessage: Message = { id: crypto.randomUUID(), role: "user", text };
    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setDraft("");
    runAssistantReply(nextHistory);
  }

  function handleRetry(assistantIndex: number) {
    if (sending) return;
    // Resend everything up through the user message that preceded this reply.
    const history = messages.slice(0, assistantIndex);
    setMessages(history);
    runAssistantReply(history);
  }

  function handleFeedback(message: Message, index: number, value: "like" | "dislike") {
    if (!user) return;
    const precedingUser = [...messages.slice(0, index)].reverse().find((m) => m.role === "user");
    recordFeedback({
      uid: user.uid,
      question: precedingUser?.text ?? "",
      answer: message.text,
      feedback: value,
    });
  }

  function handlePickFiles(kind: "camera" | "photos" | "files") {
    if (!fileInputRef.current) return;
    fileInputRef.current.accept =
      kind === "camera" || kind === "photos" ? "image/*" : "*/*";
    if (kind === "camera") fileInputRef.current.setAttribute("capture", "environment");
    else fileInputRef.current.removeAttribute("capture");
    fileInputRef.current.click();
  }

  async function handleFileChosen(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const asset = await uploadToCloudinary(file);
      console.log("Uploaded to Cloudinary:", asset.url);
      // TODO: attach asset.url to the draft message before sending.
    } catch (err) {
      console.error(err);
    } finally {
      e.target.value = "";
    }
  }

  return (
    <div className="chat-shell">
      <input type="file" ref={fileInputRef} hidden onChange={handleFileChosen} />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        recentChats={recentChats}
      />

      <div className="chat-topbar">
        <button
          type="button"
          className="composer-icon-btn"
          aria-label="Open menu"
          onClick={() => setSidebarOpen(true)}
        >
          <MenuGlyph />
        </button>

        <div className="wordmark" style={{ fontSize: 18 }}>
          <span className="wordmark-mark" style={{ width: 22, height: 22 }} />
          Caude
        </div>

        <div style={{ display: "flex", gap: 4 }}>
          <ChatOptionsMenu
            chatTitle={chatTitle}
            starred={starred}
            onShare={() => {}}
            onRename={() => {
              const next = window.prompt("Rename chat", chatTitle);
              if (next && next.trim()) setChatTitle(next.trim());
            }}
            onToggleStar={() => setStarred((v) => !v)}
            onAddToProject={() => {}}
            onAddToHome={() => {}}
            onDelete={() => {}}
          />
          <button
            type="button"
            className="composer-icon-btn"
            aria-label="Settings"
            onClick={() => navigate("/settings")}
          >
            <GearGlyph />
          </button>
        </div>
      </div>

      <div className="chat-scroll">
        {messages.length === 0 ? (
          <div className="chat-greeting">
            <h1>
              {timeOfDayGreeting()}, {firstName}
            </h1>
          </div>
        ) : (
          <div className="message-list">
            {messages.map((m, i) => {
              const threaded = i > 0 && messages[i - 1].role === m.role;
              return (
                <div key={m.id} className={`message-row ${m.role} ${threaded ? "threaded" : ""}`}>
                  <div className={`message-avatar ${m.role}`}>
                    {m.role === "assistant" ? "C" : firstName.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="message-bubble">
                      {m.pending ? (
                        <span className="typing-dots">
                          <span />
                          <span />
                          <span />
                        </span>
                      ) : (
                        <MessageContent text={m.text} />
                      )}
                    </div>
                    {!m.pending && (
                      <MessageActions
                        text={m.text}
                        role={m.role}
                        onRetry={m.role === "assistant" ? () => handleRetry(i) : undefined}
                        onFeedback={m.role === "assistant" ? (v) => handleFeedback(m, i, v) : undefined}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="composer-disclaimer">Caude AI can make mistakes. Please double-check responses.</p>

      <div className="composer-wrap">
        <div className="composer">
          <textarea
            placeholder="Chat with Caude…"
            value={draft}
            rows={1}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <div className="composer-row">
            <AttachMenu
              webSearchEnabled={webSearchEnabled}
              onWebSearchChange={setWebSearchEnabled}
              toolAccess={toolAccess}
              onToolAccessChange={setToolAccess}
              onPickFiles={handlePickFiles}
            />

            <ModelMenu
              model="Apex 1.0"
              effort={effort}
              onEffortChange={setEffort}
              thinkingEnabled={thinkingEnabled}
              onThinkingChange={setThinkingEnabled}
            />

            <div style={{ flex: 1 }} />

            <button type="button" className="composer-icon-btn" aria-label="Voice input">
              <MicGlyph />
            </button>
            <button
              type="button"
              className="composer-send"
              aria-label="Send message"
              disabled={!draft.trim() || sending}
              onClick={handleSend}
            >
              <SendGlyph />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function GearGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
function MicGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 11a7 7 0 0014 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 18v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function SendGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M4 12l16-7-5.5 16-3-6.5L4 12z" fill="currentColor" />
    </svg>
  );
}
