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

export default function Slide03BASalesHistory() {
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
        <span>SECTION C — SALES RECORD</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>

      {/* Content */}
      <div style={{ position: "absolute", top: "14vh", left: "8vw", width: "84vw", height: "74vh", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3vh", borderBottom: "0.1vh solid rgba(125,211,252,0.3)", paddingBottom: "2vh" }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>
              BA Sales History
            </h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 02 — PREVIOUS SALES TO BRITISH AIRWAYS
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>DATA SET: BA-SALES</div>
            <div>PERIOD: HISTORICAL</div>
          </div>
        </div>

        {/* Two columns */}
        <div style={{ display: "flex", gap: "4vw", flex: 1 }}>

          {/* Left — bar chart */}
          <div style={{ flex: 1.4, border: "0.1vw solid rgba(125,211,252,0.3)", backgroundColor: "rgba(15,37,55,0.5)", position: "relative", display: "flex", flexDirection: "column" }}>
            <div style={{ borderBottom: "0.1vw solid rgba(125,211,252,0.3)", padding: "0.7vh 1vw", fontSize: "0.72vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>CHART 1.0 — ANNUAL UNITS SOLD</div>
            <div style={{ flex: 1, padding: "3vh 3vw 4vh 5vw", display: "flex", alignItems: "flex-end", gap: "2.5vw", position: "relative" }}>
              {/* Y Axis */}
              <div style={{ position: "absolute", left: "4vw", top: "3vh", bottom: "4vh", width: "0.1vw", backgroundColor: "#7DD3FC" }} />
              {/* X Axis */}
              <div style={{ position: "absolute", left: "4vw", bottom: "4vh", right: "3vw", height: "0.1vw", backgroundColor: "#7DD3FC" }} />
              {/* Grid lines */}
              <div style={{ position: "absolute", left: "4vw", right: "3vw", bottom: "calc(4vh + 25%)", height: "0.1vw", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)" }} />
              <div style={{ position: "absolute", left: "4vw", right: "3vw", bottom: "calc(4vh + 50%)", height: "0.1vw", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)" }} />
              <div style={{ position: "absolute", left: "4vw", right: "3vw", bottom: "calc(4vh + 75%)", height: "0.1vw", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)" }} />
              {/* Bars */}
              <div style={{ flex: 1, height: "45%", backgroundColor: "rgba(125,211,252,0.2)", border: "0.1vw solid rgba(125,211,252,0.6)", position: "relative" }}>
                <div style={{ position: "absolute", top: "-2.2vh", width: "100%", textAlign: "center", fontSize: "0.8vw", color: "#7DD3FC" }}>TBC</div>
                <div style={{ position: "absolute", bottom: "-2.8vh", width: "100%", textAlign: "center", fontSize: "0.78vw", color: "rgba(224,242,254,0.7)" }}>2022</div>
              </div>
              <div style={{ flex: 1, height: "60%", backgroundColor: "rgba(125,211,252,0.32)", border: "0.1vw solid rgba(125,211,252,0.6)", position: "relative" }}>
                <div style={{ position: "absolute", top: "-2.2vh", width: "100%", textAlign: "center", fontSize: "0.8vw", color: "#7DD3FC" }}>TBC</div>
                <div style={{ position: "absolute", bottom: "-2.8vh", width: "100%", textAlign: "center", fontSize: "0.78vw", color: "rgba(224,242,254,0.7)" }}>2023</div>
              </div>
              <div style={{ flex: 1, height: "72%", backgroundColor: "rgba(125,211,252,0.44)", border: "0.1vw solid rgba(125,211,252,0.7)", position: "relative" }}>
                <div style={{ position: "absolute", top: "-2.2vh", width: "100%", textAlign: "center", fontSize: "0.8vw", color: "#7DD3FC" }}>TBC</div>
                <div style={{ position: "absolute", bottom: "-2.8vh", width: "100%", textAlign: "center", fontSize: "0.78vw", color: "rgba(224,242,254,0.7)" }}>2024</div>
              </div>
              <div style={{ flex: 1, height: "88%", backgroundColor: "rgba(125,211,252,0.6)", border: "0.1vw solid #7DD3FC", position: "relative" }}>
                <div style={{ position: "absolute", top: "-2.2vh", width: "100%", textAlign: "center", fontSize: "0.8vw", color: "#FFFFFF", fontWeight: "bold" }}>TBC</div>
                <div style={{ position: "absolute", bottom: "-2.8vh", width: "100%", textAlign: "center", fontSize: "0.78vw", color: "#7DD3FC", fontWeight: "bold" }}>2025</div>
              </div>
            </div>
          </div>

          {/* Right — key metrics */}
          <div style={{ flex: 0.9, display: "flex", flexDirection: "column", gap: "2vh" }}>
            <div style={{ padding: "1.5vw", border: "0.15vw solid #7DD3FC", backgroundColor: "rgba(125,211,252,0.07)" }}>
              <div style={{ fontSize: "0.78vw", color: "rgba(224,242,254,0.65)", marginBottom: "0.8vh", letterSpacing: "0.1vw" }}>TOTAL PARTS SUPPLIED</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.2vw", color: "#FFFFFF", lineHeight: 1, fontWeight: 700 }}>TBC</div>
            </div>
            <div style={{ padding: "1.5vw", border: "0.1vw solid rgba(125,211,252,0.4)", backgroundColor: "rgba(125,211,252,0.03)" }}>
              <div style={{ fontSize: "0.78vw", color: "rgba(224,242,254,0.65)", marginBottom: "0.8vh", letterSpacing: "0.1vw" }}>TOTAL CONTRACT VALUE</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.2vw", color: "#FFFFFF", lineHeight: 1, fontWeight: 700 }}>TBC</div>
            </div>
            <div style={{ padding: "1.5vw", border: "0.1vw solid rgba(125,211,252,0.4)", backgroundColor: "rgba(125,211,252,0.03)" }}>
              <div style={{ fontSize: "0.78vw", color: "rgba(224,242,254,0.65)", marginBottom: "0.8vh", letterSpacing: "0.1vw" }}>ON-TIME DELIVERY RATE</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.2vw", color: "#FFFFFF", lineHeight: 1, fontWeight: 700 }}>TBC</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "auto" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 03/08</div>
        </div>
      </div>

      {/* Bottom-right title block */}
      <div style={{ position: "absolute", bottom: "4vh", right: "4vw", width: "16vw", height: "9vh", border: "0.1vw solid #7DD3FC", display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, borderBottom: "0.1vw solid #7DD3FC", display: "flex", alignItems: "center", paddingLeft: "0.6vw", fontSize: "0.7vw", letterSpacing: "0.08vw" }}>APPR: ______________</div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", paddingLeft: "0.6vw", fontSize: "0.7vw", letterSpacing: "0.08vw" }}>SCALE: NTS</div>
      </div>
    </div>
  );
}
