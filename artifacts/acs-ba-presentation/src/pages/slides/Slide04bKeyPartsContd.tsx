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

const parts = [
  { num: "04", title: "Inboard Flaps", ata: "ATA 57", class: "High-Lift Device", qr: "qr-part-04.png", url: "https://static1.squarespace.com/static/65e87d93aeba644222ecf545/t/6a0b14035fee870a2529d7be/1779110917010/R104891+SVS+IMAGES+W17215+ACS.PDF", pdf: "pdfs/photos-04-inboard-flaps.pdf" },
  { num: "05", title: "Outboard Flaps", ata: "ATA 57", class: "High-Lift Device", qr: "qr-part-05.png", url: "https://static1.squarespace.com/static/65e87d93aeba644222ecf545/t/6a06dd88cf37306c3344e0bf/1778834826485/SV+PHOTOS+R105026+SV+PHOTOS.PDF", pdf: "pdfs/photos-05-outboard-flaps.pdf" },
];

export default function Slide04bKeyPartsContd() {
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
        <span>SECTION D — KEY PARTS OVERVIEW (CONTD.)</span>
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
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>specialised Parts</h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 03 — COMPONENTS ACS SPECIALISES IN (2 OF 2)
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>INTERCHANGEABLE</div>
            <div style={{ color: "#7DD3FC" }}>5 COMPONENT TYPES</div>
          </div>
        </div>

        {/* Parts grid */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2vh", justifyContent: "center" }}>
          {parts.map((part, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                border: "0.1vw solid rgba(125,211,252,0.3)",
                backgroundColor: "rgba(125,211,252,0.03)",
                padding: "2vh 2vw",
                gap: "3vw",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Left accent line */}
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "0.3vw", backgroundColor: "rgba(125,211,252,0.4)" }} />

              {/* Part number */}
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.2vw", fontWeight: 700, color: "rgba(125,211,252,0.5)", letterSpacing: "0.05vw", minWidth: "3.5vw" }}>
                {part.num}
              </div>

              {/* Divider */}
              <div style={{ width: "0.1vw", height: "4vh", backgroundColor: "rgba(125,211,252,0.3)" }} />

              {/* Title */}
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.8vw", fontWeight: 700, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "0.05vw" }}>
                  {part.title}
                </div>
                <div style={{ fontSize: "0.78vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.1vw", marginTop: "0.3vh" }}>
                  {part.class}
                </div>
              </div>

              {/* ATA */}
              <div style={{ textAlign: "right", fontSize: "0.8vw", color: "#7DD3FC", letterSpacing: "0.12vw" }}>
                {part.ata}
              </div>

              {/* Interchangeable tag */}
              <div style={{ padding: "0.4vh 1vw", border: "0.1vw solid rgba(125,211,252,0.4)", fontSize: "0.7vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw", whiteSpace: "nowrap" }}>
                INTERCHANGEABLE
              </div>

              {/* Per-part QR */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5vh", flexShrink: 0 }}>
                <div style={{ padding: "0.5vw", backgroundColor: "#FFFFFF", border: "0.1vw solid #7DD3FC" }}>
                  <img src={import.meta.env.BASE_URL + part.qr} alt={`${part.title} SV photos QR`} crossOrigin="anonymous" style={{ width: "18vh", height: "18vh", display: "block" }} />
                </div>
                <div style={{ fontSize: "0.65vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.1vw" }}>SCAN — SV PHOTOS</div>
                <button onClick={() => setPdfTarget({ src: import.meta.env.BASE_URL + part.pdf, title: `${part.title} — SV Photos` })} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.68vw", fontWeight: 700, letterSpacing: "0.08vw", color: "#0F2537", backgroundColor: "#7DD3FC", border: "none", cursor: "pointer", padding: "0.5vh 1vw", whiteSpace: "nowrap", position: "relative", zIndex: 5 }}>↗ OPEN PHOTOS</button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "auto" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 06/09</div>
        </div>
      </div>
    </div>
  );
}
