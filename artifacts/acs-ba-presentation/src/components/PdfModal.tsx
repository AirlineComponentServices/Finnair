import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export type PdfTarget = { src: string; title: string };

export function PdfModal({
  target,
  onClose,
}: {
  target: PdfTarget | null;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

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

  useEffect(() => {
    if (!target) return;
    let cancelled = false;
    setStatus("loading");

    const container = scrollRef.current;
    if (container) container.innerHTML = "";

    const controller = new AbortController();
    let pdfDoc: Awaited<
      ReturnType<typeof pdfjsLib.getDocument>["promise"]
    > | null = null;

    (async () => {
      try {
        const resp = await fetch(target.src, { signal: controller.signal });
        if (cancelled) return;
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.arrayBuffer();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({ data });
        const pdf = await loadingTask.promise;
        pdfDoc = pdf;
        if (cancelled) return;
        const host = scrollRef.current;
        if (!host) return;

        const targetWidth = Math.min(host.clientWidth - 32, 1100);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const scale = (targetWidth / baseViewport.width) || 1;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.style.display = "block";
          canvas.style.margin = "0 auto 16px auto";
          canvas.style.boxShadow = "0 0 1.5vh rgba(0,0,0,0.4)";
          canvas.style.background = "#FFFFFF";

          const ctx = canvas.getContext("2d");
          if (!ctx) continue;

          host.appendChild(canvas);

          await page.render({
            canvasContext: ctx,
            viewport,
            transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
          }).promise;

          if (cancelled) return;
          if (pageNum === 1) setStatus("ready");
        }
      } catch (err) {
        if (!cancelled && !(err instanceof DOMException && err.name === "AbortError")) {
          console.error("PDF render failed", err);
          setStatus("error");
        }
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      pdfDoc?.destroy().catch(() => {});
    };
  }, [target]);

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
        <div
          style={{
            flex: 1,
            position: "relative",
            backgroundColor: "#525659",
            overflow: "hidden",
          }}
        >
          <div
            ref={scrollRef}
            style={{
              position: "absolute",
              inset: 0,
              overflowY: "auto",
              overflowX: "auto",
              padding: "16px",
              boxSizing: "border-box",
            }}
          />
          {status !== "ready" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.95vw",
                fontWeight: 700,
                letterSpacing: "0.12vw",
                color: status === "error" ? "#FCA5A5" : "#7DD3FC",
                textShadow: "0 0.2vh 0.6vh rgba(0,0,0,0.6)",
              }}
            >
              {status === "error" ? "FAILED TO LOAD DOCUMENT" : "LOADING DOCUMENT…"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
