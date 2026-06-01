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

const benefits = [
  { num: "01", text: "Swift approval" },
  { num: "02", text: "No unapproved repairs" },
  { num: "03", text: "Detailed repair information" },
  { num: "04", text: "AD compliance visible" },
  { num: "05", text: "Quicker to install" },
  { num: "06", text: "Confirmation of OEM legitimate parts" },
  { num: "07", text: "Reduces time from order to wing" },
  { num: "08", text: "Assist with airline technical approval" },
];

export default function Slide11TraceabilityBA() {
  return (
    <div style={BP_BG}>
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
        <span>SECTION K — WHY THIS MATTERS</span>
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
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.6vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)", lineHeight: 1.1 }}>
              Traceability —<br />
              <span style={{ color: "#7DD3FC" }}>Why This Helps our airline customers</span>
            </h2>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>BENEFIT: OPERATIONAL</div>
            <div style={{ color: "#7DD3FC" }}>8 KEY ADVANTAGES</div>
          </div>
        </div>

        {/* Two-column benefits list */}
        <div style={{ flex: 1, display: "flex", gap: "4vw" }}>
          {/* Left column — items 1–4 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1.8vh" }}>
            {benefits.slice(0, 4).map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "1.8vw", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)", paddingBottom: "1.8vh" }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2vw", fontWeight: 700, color: "#7DD3FC", minWidth: "2.8vw", lineHeight: 1 }}>
                  {b.num}
                </div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4vw", color: "#FFFFFF", fontWeight: 500, lineHeight: 1.3 }}>
                  {b.text}
                </div>
              </div>
            ))}
          </div>

          {/* Right column — items 5–7 + summary callout */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1.8vh" }}>
            {benefits.slice(4).map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "1.8vw", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)", paddingBottom: "1.8vh" }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2vw", fontWeight: 700, color: "#7DD3FC", minWidth: "2.8vw", lineHeight: 1 }}>
                  {b.num}
                </div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4vw", color: "#FFFFFF", fontWeight: 500, lineHeight: 1.3 }}>
                  {b.text}
                </div>
              </div>
            ))}

            {/* Summary callout box */}
            <div style={{ marginTop: "auto", padding: "2vh 1.5vw", border: "0.15vw solid #7DD3FC", backgroundColor: "rgba(125,211,252,0.07)", display: "flex", flexDirection: "column", gap: "0.8vh" }}>
              <div style={{ fontSize: "0.75vw", color: "#7DD3FC", letterSpacing: "0.12vw" }}>ACS COMMITMENT</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.15vw", color: "#FFFFFF", lineHeight: 1.5 }}>
                Industry-leading trace means faster approvals, fewer delays, and total confidence from order to wing.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "auto" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 11/11</div>
        </div>
      </div>
    </div>
  );
}
