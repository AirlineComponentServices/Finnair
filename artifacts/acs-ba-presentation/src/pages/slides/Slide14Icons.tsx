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

const icons = [
  { file: "icon-aog-support.png", label: "AOG Support", tag: "≤ 1 HR DESPATCH" },
  { file: "icon-global-inventory.png", label: "Global Inventory", tag: "LIVE STOCK · 365" },
  { file: "icon-technical-expertise.png", label: "Technical Expertise", tag: "STRUCTURAL · MPDC" },
  { file: "icon-quality.png", label: "Quality", tag: "EASA / FAA APPROVED" },
];

export default function Slide14Icons() {
  return (
    <div style={BP_BG}>
      {/* Outer border */}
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
        <span>SECTION K — ICON LIBRARY</span>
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
              ACS Icon Set
            </h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 09 — BRAND ICONOGRAPHY · TRANSPARENT PNG · READY FOR CANVA
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>FORMAT: PNG · 1024 × 1024</div>
            <div style={{ color: "#7DD3FC" }}>BG: TRANSPARENT</div>
          </div>
        </div>

        {/* Icons row */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "2vw", alignItems: "stretch" }}>
          {icons.map((ic) => (
            <div key={ic.file} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.2vh", border: "0.1vw solid rgba(125,211,252,0.35)", padding: "2vh 1vw", backgroundColor: "rgba(125,211,252,0.04)" }}>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>
                <img src={import.meta.env.BASE_URL + ic.file} alt={ic.label} crossOrigin="anonymous" style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "30vh", objectFit: "contain", display: "block" }} />
              </div>
              <div style={{ width: "100%", borderTop: "0.1vh dashed rgba(125,211,252,0.3)", paddingTop: "1vh", textAlign: "center" }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.3vw", color: "#FFFFFF", fontWeight: 600, letterSpacing: "-0.02vw" }}>
                  {ic.label}
                </div>
                <div style={{ fontSize: "0.7vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.4vh" }}>
                  {ic.tag}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "3vh" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 12/12</div>
        </div>
      </div>
    </div>
  );
}
