import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProjectOptionsMenu from "../components/ProjectOptionsMenu";
import CustomInstructionsModal from "../components/CustomInstructionsModal";
import ConfirmDialog from "../components/ConfirmDialog";
import { uploadToCloudinary } from "../lib/cloudinary";

interface KnowledgeItem {
  id: string;
  name: string;
  sizeLabel: string;
}

const CAPACITY_LIMIT_LABEL = "knowledge capacity";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [projectName, setProjectName] = useState("Example");
  const [starred, setStarred] = useState(false);
  const [knowledge, setKnowledge] = useState<KnowledgeItem[]>([]);
  const [instructions, setInstructions] = useState("");
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmArchiveOpen, setConfirmArchiveOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Rough capacity model: treat 100 items as "full" until you wire up a
  // real token/byte count from your backend.
  const capacityPct = Math.min(100, Math.round((knowledge.length / 10) * 100));

  async function handleAddContentClick() {
    fileInputRef.current?.click();
  }

  async function handleFileChosen(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const asset = await uploadToCloudinary(file);
      setKnowledge((prev) => [
        ...prev,
        {
          id: asset.publicId,
          name: asset.originalFilename,
          sizeLabel: `${Math.round(asset.bytes / 1024)} KB`,
        },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function handleRename() {
    const next = window.prompt("Rename project", projectName);
    if (next && next.trim()) setProjectName(next.trim());
  }

  return (
    <div className="list-page">
      <input type="file" ref={fileInputRef} hidden onChange={handleFileChosen} />

      <div className="list-page-topbar" style={{ display: "flex", justifyContent: "space-between" }}>
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
        <ProjectOptionsMenu
          starred={starred}
          onToggleStar={() => setStarred((v) => !v)}
          onRename={handleRename}
          onArchive={() => setConfirmArchiveOpen(true)}
          onDelete={() => setConfirmDeleteOpen(true)}
        />
      </div>

      <h1 className="list-page-title" style={{ paddingBottom: 4 }}>
        {projectName}
      </h1>
      <div style={{ padding: "0 20px 16px" }}>
        <span className="badge-pill">
          <LockGlyph /> Private
        </span>
      </div>

      <div className="project-cards">
        <div className="project-card">
          <div className="project-card-title">Knowledge</div>
          <div className="capacity-track">
            <div className="capacity-fill" style={{ width: `${capacityPct}%` }} />
          </div>
          <div className="capacity-label">{capacityPct}% of {CAPACITY_LIMIT_LABEL} used</div>

          {knowledge.length > 0 && (
            <ul className="knowledge-list">
              {knowledge.map((k) => (
                <li key={k.id}>
                  <span className="list-row-title">{k.name}</span>
                  <span className="list-row-meta">{k.sizeLabel}</span>
                </li>
              ))}
            </ul>
          )}

          <button type="button" className="add-content-btn" onClick={handleAddContentClick} disabled={uploading}>
            <PlusGlyph /> {uploading ? "Uploading…" : "Add content"}
          </button>
          <p className="project-card-hint">
            Add documents, text, code, or other files so Caude can use them as
            context for every chat in {projectName}.
          </p>
        </div>

        <div className="project-card">
          <div className="project-card-title">Instructions</div>
          <p className="project-card-hint" style={{ marginTop: 0 }}>
            {instructions
              ? instructions
              : `Set how Caude should behave and respond across every chat in ${projectName}.`}
          </p>
          <button type="button" className="add-content-btn" onClick={() => setInstructionsOpen(true)}>
            {instructions ? "Edit instructions" : "Add instructions"}
          </button>
        </div>
      </div>

      <div className="list-empty-state">
        <ChatsGlyph />
        <p>Chats in this project will show up here.</p>
      </div>

      <button type="button" className="fab" onClick={() => navigate("/chat")}>
        <PlusGlyph /> New chat
      </button>

      <CustomInstructionsModal
        open={instructionsOpen}
        projectName={projectName}
        initialValue={instructions}
        onSave={(value) => {
          setInstructions(value);
          setInstructionsOpen(false);
        }}
        onCancel={() => setInstructionsOpen(false)}
      />

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete project"
        message={`Are you sure? Deleting ${projectName} removes its knowledge, instructions, and links to its chats. This can't be undone.`}
        confirmLabel="Delete"
        onConfirm={() => {
          setConfirmDeleteOpen(false);
          navigate("/projects");
        }}
        onCancel={() => setConfirmDeleteOpen(false)}
      />

      <ConfirmDialog
        open={confirmArchiveOpen}
        title="Archive project"
        message={`${projectName} will move to your archived projects. You can restore it anytime.`}
        confirmLabel="Archive"
        danger={false}
        onConfirm={() => {
          setConfirmArchiveOpen(false);
          navigate("/projects");
        }}
        onCancel={() => setConfirmArchiveOpen(false)}
      />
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
function LockGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="11" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 11V7a4 4 0 018 0v4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
function ChatsGlyph() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)" }}>
      <path
        d="M20 12a7 7 0 01-10.4 6.1L5 19l1-3.6A7 7 0 1120 12z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
