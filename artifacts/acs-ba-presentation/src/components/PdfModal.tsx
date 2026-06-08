import { useEffect } from "react";

export type PdfTarget = { src: string; title: string };

export function PdfModal({
  target,
  onClose,
}: {
  target: PdfTarget | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === " "
      ) {
        e.stopPropagation();
      }
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        backgroundColor: "rgba(8,18,28,0.88)",
        backdropFilter: "blur(0.3vw)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "3vh 3vw",
        boxSizing: "border-box",
        fontFamily: "'DM Mono', monospace",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0F2537",
          border: "0.15vw solid #7DD3FC",
          boxShadow: "0 0 4vh rgba(125,211,252,0.25)",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1vw",
            padding: "1.3vh 1.4vw",
            borderBottom: "0.1vw solid rgba(125,211,252,0.3)",
            backgroundColor: "rgba(125,211,252,0.06)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.95vw",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.06vw",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {target.title}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", flexShrink: 0 }}>
            <a
              href={target.src}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.68vw",
                fontWeight: 700,
                letterSpacing: "0.06vw",
                color: "#7DD3FC",
                textDecoration: "none",
                border: "0.1vw solid rgba(125,211,252,0.5)",
                padding: "0.5vh 1vw",
                whiteSpace: "nowrap",
              }}
            >
              ↗ NEW TAB
            </a>
            <button
              onClick={onClose}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.78vw",
                fontWeight: 700,
                letterSpacing: "0.06vw",
                color: "#0F2537",
                backgroundColor: "#7DD3FC",
                border: "none",
                padding: "0.5vh 1.1vw",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              ✕ CLOSE
            </button>
          </div>
        </div>
        {/* Body */}
        <iframe
          src={target.src}
          title={target.title}
          style={{ flex: 1, width: "100%", border: "none", backgroundColor: "#525659" }}
        />
      </div>
    </div>
  );
}
