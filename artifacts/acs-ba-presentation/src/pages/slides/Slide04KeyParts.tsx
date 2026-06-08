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
  { num: "01", title: "Elevators", ata: "ATA 55-20", class: "Flight Control Surface", qr: "qr-part-01.png", url: "https://static1.squarespace.com/static/65e87d93aeba644222ecf545/t/6a06dc4f9a432c11630f2276/1778834513045/SVS+PHOTOS+W17031+ACS.PDF", pdf: "pdfs/photos-01-elevators.pdf" },
  { num: "02", title: "Rudders", ata: "ATA 55-40", class: "Flight Control Surface", qr: "qr-part-02.png", url: "https://static1.squarespace.com/static/65e87d93aeba644222ecf545/t/6a06dc795065b52b54b017aa/1778834554932/R105121+SVPHOTOS.pdf", pdf: "pdfs/photos-02-rudders.pdf" },
  { num: "03", title: "Pylon Fairings", ata: "ATA 54-50", class: "Nacelle / Structure", qr: "qr-part-03.png", url: "https://static1.squarespace.com/static/65e87d93aeba644222ecf545/t/6a06dc9e579b20077eb6bd65/1778834591049/IMAGES+W14166+ACS.PDF", pdf: "pdfs/photos-03-pylon-fairings.pdf" },
].slice(0, 3);

export default function Slide04KeyParts() {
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
        <span>SECTION D — KEY PARTS OVERVIEW</span>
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
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>Specialised Parts</h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 03 — COMPONENTS ACS SPECIALISES IN (1 OF 2)
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>INTERCHANGEABLE</div>
            <div style={{ color: "#7DD3FC" }}>5 COMPONENT TYPES</div>
          </div>
        </div>

        {/* Parts grid */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1.5vh", justifyContent: "center" }}>
          {parts.map((part, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                border: "0.1vw solid rgba(125,211,252,0.3)",
                backgroundColor: i === 0 ? "rgba(125,211,252,0.07)" : "rgba(125,211,252,0.03)",
                padding: "1.2vh 2vw",
                gap: "3vw",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Left accent line */}
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "0.3vw", backgroundColor: i === 0 ? "#7DD3FC" : "rgba(125,211,252,0.4)" }} />

              {/* Part number */}
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.2vw", fontWeight: 700, color: i === 0 ? "#7DD3FC" : "rgba(125,211,252,0.5)", letterSpacing: "0.05vw", minWidth: "3.5vw" }}>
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
                  <img src={import.meta.env.BASE_URL + part.qr} alt={`${part.title} SV photos QR`} crossOrigin="anonymous" style={{ width: "11vh", height: "11vh", display: "block" }} />
                </div>
                <div style={{ fontSize: "0.6vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.1vw" }}>SCAN — SV PHOTOS</div>
                <button onClick={() => setPdfTarget({ src: import.meta.env.BASE_URL + part.pdf, title: `${part.title} — SV Photos` })} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62vw", fontWeight: 700, letterSpacing: "0.08vw", color: "#0F2537", backgroundColor: "#7DD3FC", border: "none", cursor: "pointer", padding: "0.4vh 0.9vw", whiteSpace: "nowrap", position: "relative", zIndex: 5 }}>↗ OPEN PHOTOS</button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "auto" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 05/09</div>
        </div>
      </div>
    </div>
  );
}
