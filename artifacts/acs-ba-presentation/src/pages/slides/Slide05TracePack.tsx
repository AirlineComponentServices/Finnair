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

export default function Slide05TracePack() {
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
        <span>SECTION D — SAMPLE TRACE PACK</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>
      {/* ACS Logo */}
      <img src={import.meta.env.BASE_URL + "acs-logo.png"} alt="ACS" crossOrigin="anonymous" style={{ position: "absolute", top: "4vh", right: "4vw", height: "16vh", opacity: 0.85 }} />
      {/* Content */}
      <div style={{ position: "absolute", top: "14vh", left: "8vw", width: "84vw", height: "74vh", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3vh", borderBottom: "0.1vh solid rgba(125,211,252,0.3)", paddingBottom: "2vh" }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>
              Trace Pack Example
            </h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 04 — SAMPLE DOCUMENTATION PACKAGE — FLAP TRACE
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>REF: FLAP TRACE</div>
            <div style={{ color: "#7DD3FC" }}>SCAN TO OPEN</div>
          </div>
        </div>

        {/* Main row: QR hero on left, supporting copy on right */}
        <div style={{ flex: 1, display: "flex", gap: "5vw", alignItems: "center", minHeight: 0 }}>

          {/* QR hero block */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2vh", flexShrink: 0 }}>
            {/* corner brackets frame */}
            <div style={{ position: "relative", padding: "2.5vh 2vw" }}>
              {/* corner brackets */}
              <div style={{ position: "absolute", top: 0, left: 0, width: "2vw", height: "2vh", borderTop: "0.25vw solid #7DD3FC", borderLeft: "0.25vw solid #7DD3FC" }} />
              <div style={{ position: "absolute", top: 0, right: 0, width: "2vw", height: "2vh", borderTop: "0.25vw solid #7DD3FC", borderRight: "0.25vw solid #7DD3FC" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, width: "2vw", height: "2vh", borderBottom: "0.25vw solid #7DD3FC", borderLeft: "0.25vw solid #7DD3FC" }} />
              <div style={{ position: "absolute", bottom: 0, right: 0, width: "2vw", height: "2vh", borderBottom: "0.25vw solid #7DD3FC", borderRight: "0.25vw solid #7DD3FC" }} />

              <div style={{ padding: "2vh 1.5vw", backgroundColor: "#FFFFFF", border: "0.2vw solid #7DD3FC" }}>
                <img src={import.meta.env.BASE_URL + "qr-trace.png"} alt="Trace Pack QR" crossOrigin="anonymous" style={{ width: "38vh", height: "38vh", display: "block" }} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1vw", fontSize: "0.9vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.15vw", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>
              <span style={{ borderTop: "0.15vh solid rgba(125,211,252,0.5)", width: "3vw" }} />
              <span>SCAN TO VIEW FULL TRACE PACK</span>
              <span style={{ borderTop: "0.15vh solid rgba(125,211,252,0.5)", width: "3vw" }} />
            </div>
            <button onClick={() => setPdfTarget({ src: import.meta.env.BASE_URL + "pdfs/elevator-trace-ic10369.pdf", title: "Sample Trace Pack — Flap Trace IC10369" })} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.05vw", fontWeight: 700, letterSpacing: "0.12vw", color: "#0F2537", backgroundColor: "#7DD3FC", border: "none", cursor: "pointer", padding: "1.1vh 2.2vw", whiteSpace: "nowrap", position: "relative", zIndex: 5 }}>↗ OPEN TRACE PACK</button>
          </div>

          {/* Right column — what's in the pack */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2vh", minWidth: 0 }}>

            <div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2vw", color: "#FFFFFF", fontWeight: 700, lineHeight: 1.15, marginBottom: "1vh" }}>A complete documentation package 
              23-Apr-2026
</div>
              <div style={{ fontSize: "1.05vw", color: "rgba(224,242,254,0.75)", lineHeight: 1.55, fontFamily: "'DM Mono', monospace", letterSpacing: "0.05vw" }}>
                INBOARD MAIN FLAP ASSEMBLY <span style={{ color: "#7DD3FC" }}>D5757065002600</span>
              </div>
            </div>

            {/* Pack contents list */}
            <div style={{ border: "0.1vw solid rgba(125,211,252,0.35)", backgroundColor: "rgba(125,211,252,0.04)" }}>
              <div style={{ borderBottom: "0.1vw solid rgba(125,211,252,0.3)", padding: "0.7vh 1.2vw", fontSize: "0.7vw", color: "#7DD3FC", letterSpacing: "0.12vw", fontWeight: 600, backgroundColor: "rgba(125,211,252,0.07)" }}>
                PACK CONTENTS
              </div>
              <div style={{ padding: "1.5vh 1.5vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2vh 2vw" }}>
                {[
                  ["01", "EASA Form 1 / FAA 8130-3"],
                  ["02", "Back-to-Birth Certificates"],
                  ["03", "Airbus Repair Data"],
                  ["04", "Dent & Buckle Charts"],
                  ["05", "MPD Task Compliance"],
                  ["06", "Component History Log"],
                ].map(([n, label]) => (
                  <div key={n} style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85vw", color: "#7DD3FC", fontWeight: 700, letterSpacing: "0.1vw", minWidth: "1.8vw" }}>{n}</div>
                    <div style={{ width: "0.1vw", height: "2.5vh", backgroundColor: "rgba(125,211,252,0.3)" }} />
                    <div style={{ fontSize: "0.95vw", color: "#FFFFFF", fontWeight: 500 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "auto" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 04/08</div>
        </div>
      </div>
    </div>
  );
}
