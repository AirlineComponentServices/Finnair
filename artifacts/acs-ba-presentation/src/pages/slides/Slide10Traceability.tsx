import { useState } from "react";
import { PdfModal, type PdfTarget } from "@/components/PdfModal";

const BP_BG: React.CSSProperties = {
  width: "100vw",
  height: "100vh",
  overflow: "hidden",
  backgroundColor: "#0F2537",
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.08) 0.1vh, transparent 0.1vh), linear-gradient(90deg, rgba(255,255,255,0.08) 0.1vw, transparent 0.1vw), linear-gradient(rgba(255,255,255,0.04) 0.05vh, transparent 0.05vh), linear-gradient(90deg, rgba(255,255,255,0.04) 0.05vw, transparent 0.05vw)",
  backgroundSize: "5vw 5vw, 5vw 5vw, 1vw 1vw, 1vw 1vw",
  color: "#E0F2FE",
  fontFamily: "'DM Mono', monospace",
  position: "relative",
  boxSizing: "border-box",
};

const items = [
  {
    label: "RCTDS",
    title: "Removable Component Transfer Data Sheets",
    detail: "Completed for all operator sales. Easy to read and interpret — pages aligned, links highlighted.",
    qr: "qr-rctds.png",
    qrLabel: "RCTDS — IC10369",
    url: "https://static1.squarespace.com/static/65e87d93aeba644222ecf545/t/6a06da2aa4b30041ca9e20d1/1778833965680/Elevator+-+RCTDS+IC10369+v2.pdf",
    pdf: "pdfs/rctds-ic10369.pdf",
  },
  {
    label: "ACS STOCK",
    title: "Back to Birth Traceability",
    detail: "Airbus repair data requested. Previous Dent & Buckle charts and previous repair history included for all ACS stock units.",
    qr: "qr-trace.png",
    qrLabel: "TRACE — IC10369",
    url: "https://static1.squarespace.com/static/65e87d93aeba644222ecf545/t/6a06d9e416ed5d44c3f16ab6/1778833896718/Elevator+trace+-+IC10369.pdf",
    pdf: "pdfs/elevator-trace-ic10369.pdf",
  },
  {
    label: "RETURN CORES",
    title: "Back to Last Operator",
    detail: "Airbus repair data requested. Previous Dent & Buckle charts included for all return cores.",
  },
  {
    label: "MPD TASKS",
    title: "Maintenance Planning Document Compliance",
    detail: "MPD tasks completed during repairs — for example, elevator tip caps and internal inspection — performed before delivery.",
  },
];

export default function Slide10Traceability() {
  const [pdfTarget, setPdfTarget] = useState<PdfTarget | null>(null);
  return (
    <div style={BP_BG}>
      <PdfModal target={pdfTarget} onClose={() => setPdfTarget(null)} />
      {/* Border */}
      <div style={{ position: "absolute", top: "2vh", left: "2vw", right: "2vw", bottom: "2vh", border: "0.2vw solid #7DD3FC", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", top: "1vh", left: "1vw", right: "1vw", bottom: "1vh", border: "0.1vw dashed rgba(125,211,252,0.4)", boxSizing: "border-box" }} />
      </div>

      {/* Crosshairs */}
      <div style={{ position: "absolute", top: "10vh", left: "10vw", width: "2vw", height: "0.1vh", backgroundColor: "#7DD3FC" }} />
      <div style={{ position: "absolute", top: "calc(10vh - 1vw)", left: "10.95vw", width: "0.1vw", height: "2vw", backgroundColor: "#7DD3FC" }} />
      <div style={{ position: "absolute", bottom: "10vh", right: "10vw", width: "2vw", height: "0.1vh", backgroundColor: "#7DD3FC" }} />
      <div style={{ position: "absolute", bottom: "calc(10vh - 1vw)", right: "10.95vw", width: "0.1vw", height: "2vw", backgroundColor: "#7DD3FC" }} />

      {/* Top dimension marker */}
      <div style={{ position: "absolute", top: "4vh", left: "50vw", transform: "translateX(-50%)", fontSize: "0.8vw", color: "#7DD3FC", display: "flex", alignItems: "center", gap: "1vw", letterSpacing: "0.15vw" }}>
        <span>|</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>SECTION J — TRACEABILITY</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>

      {/* ACS Logo */}
      <img src={import.meta.env.BASE_URL + "acs-logo.png"} alt="ACS" style={{ position: "absolute", top: "4vh", right: "4vw", height: "16vh", opacity: 0.85 }} />

      {/* Content */}
      <div style={{ position: "absolute", top: "14vh", left: "8vw", width: "84vw", height: "74vh", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3vh", borderBottom: "0.1vh solid rgba(125,211,252,0.3)", paddingBottom: "2vh" }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>
              Traceability
            </h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 08 — INDUSTRY-LEADING DOCUMENTATION STANDARDS
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>STANDARD: EASA / FAA</div>
            <div style={{ color: "#7DD3FC" }}>BACK TO BIRTH</div>
          </div>
        </div>

        {/* Items grid */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vh 2vw" }}>
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                border: "0.1vw solid rgba(125,211,252,0.35)",
                backgroundColor: "rgba(125,211,252,0.04)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Card header strip */}
              <div style={{
                borderBottom: "0.1vw solid rgba(125,211,252,0.3)",
                padding: "0.7vh 1.2vw",
                display: "flex",
                alignItems: "center",
                gap: "1vw",
                backgroundColor: "rgba(125,211,252,0.07)",
              }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72vw", color: "#7DD3FC", letterSpacing: "0.12vw", fontWeight: 600 }}>
                  {item.label}
                </div>
              </div>
              {/* Card body */}
              <div style={{ padding: "1.5vh 1.2vw 1.5vh 2.5vw", flex: 1, display: "flex", alignItems: "center", gap: "1.2vw", position: "relative" }}>
                <div style={{ position: "absolute", left: "1.2vw", top: 0, bottom: 0, width: "0.25vw", backgroundColor: "#7DD3FC" }} />
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.15vw", color: "#FFFFFF", fontWeight: 600, marginBottom: "0.8vh", lineHeight: 1.3 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "1vw", color: "rgba(224,242,254,0.8)", lineHeight: 1.6 }}>
                    {item.detail}
                  </div>
                </div>
                {item.qr && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5vh", flexShrink: 0 }}>
                    <div style={{ padding: "0.4vw", backgroundColor: "#FFFFFF", border: "0.1vw solid #7DD3FC" }}>
                      <img src={import.meta.env.BASE_URL + item.qr} alt={item.qrLabel} crossOrigin="anonymous" style={{ width: "13vh", height: "13vh", display: "block" }} />
                    </div>
                    <div style={{ fontSize: "0.58vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.08vw", textAlign: "center" }}>SCAN — {item.qrLabel}</div>
                    <button onClick={() => setPdfTarget({ src: import.meta.env.BASE_URL + (item.pdf ?? ""), title: item.qrLabel ?? "Document" })} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6vw", fontWeight: 700, letterSpacing: "0.08vw", color: "#0F2537", backgroundColor: "#7DD3FC", border: "none", cursor: "pointer", padding: "0.4vh 0.9vw", whiteSpace: "nowrap", position: "relative", zIndex: 5 }}>↗ OPEN PDF</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "auto" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 10/11</div>
        </div>
      </div>
    </div>
  );
}
