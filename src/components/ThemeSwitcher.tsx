import { useTheme, LightVariant, DarkVariant } from "../context/ThemeContext";

const LIGHT_VARIANTS: { key: LightVariant; label: string; swatch: string }[] = [
  { key: "white", label: "White", swatch: "#ffffff" },
  { key: "orange", label: "Orange", swatch: "#e8672b" },
  { key: "grey", label: "Grey", swatch: "#c7c9ce" },
];

const DARK_VARIANTS: { key: DarkVariant; label: string; swatch: string }[] = [
  { key: "grey", label: "Grey", swatch: "#3a3c46" },
  { key: "orange", label: "Orange", swatch: "#f07b3d" },
  { key: "black", label: "Black", swatch: "#0a0a0b" },
];

export default function ThemeSwitcher() {
  const { mode, variant, setMode, setVariant } = useTheme();
  const variants = mode === "light" ? LIGHT_VARIANTS : DARK_VARIANTS;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", gap: 6 }}>
        <button
          type="button"
          className={`mode-tab ${mode === "light" ? "mode-tab-active" : ""}`}
          onClick={() => setMode("light")}
        >
          Light
        </button>
        <button
          type="button"
          className={`mode-tab ${mode === "dark" ? "mode-tab-active" : ""}`}
          onClick={() => setMode("dark")}
        >
          Dark
        </button>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        {variants.map((v) => (
          <button
            key={v.key}
            type="button"
            aria-label={v.label}
            onClick={() => setVariant(v.key)}
            className="swatch-btn"
            style={{
              borderColor: variant === v.key ? "var(--accent)" : "var(--border)",
            }}
          >
            <span style={{ background: v.swatch }} className="swatch-fill" />
            <span style={{ fontSize: 11 }}>{v.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
