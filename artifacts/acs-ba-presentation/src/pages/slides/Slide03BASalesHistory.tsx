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
      {/* ACS Logo */}
      <img src={import.meta.env.BASE_URL + "acs-logo.png"} alt="ACS" style={{ position: "absolute", top: "4vh", right: "4vw", height: "16vh", opacity: 0.85 }} />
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

          {/* Left — most popular parts table */}
          <div style={{ flex: 1.4, border: "0.1vw solid rgba(125,211,252,0.3)", backgroundColor: "rgba(15,37,55,0.5)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ borderBottom: "0.1vw solid rgba(125,211,252,0.3)", padding: "0.7vh 1vw", fontSize: "0.72vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>TABLE 1.0 — MOST ORDERED PARTS (SINCE 2013)</div>
            {/* Table header */}
            <div style={{ display: "flex", padding: "0.6vh 1.2vw", borderBottom: "0.1vw solid rgba(125,211,252,0.25)", backgroundColor: "rgba(125,211,252,0.08)" }}>
              <div style={{ flex: 2, fontSize: "0.68vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>PART NUMBER</div>
              <div style={{ flex: 2.5, fontSize: "0.68vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>DESCRIPTION</div>
              <div style={{ flex: 0.7, fontSize: "0.68vw", color: "#7DD3FC", letterSpacing: "0.1vw", textAlign: "right" }}>QTY</div>
            </div>
            {/* Table rows */}
            {[
              { pn: "D5757100800100", desc: "R/H O/B Main Flap", qty: 28, highlight: true },
              { pn: "D5757100800000", desc: "L/H O/B Main Flap", qty: 25, highlight: true },
              { pn: "D4988500000400", desc: "APU Exhaust Muffler", qty: 10, highlight: false },
              { pn: "D5757420201300", desc: "R/H O/B Main Flap", qty: 7, highlight: false },
              { pn: "D5757420201200", desc: "L/H O/B Main Flap", qty: 7, highlight: false },
              { pn: "D5528000301300", desc: "A320 R/H Elevator", qty: 7, highlight: false },
              { pn: "D5746057700100", desc: "#5 R/H Slat", qty: 7, highlight: false },
              { pn: "D5757065001600", desc: "L/H I/B Main Flap", qty: 6, highlight: false },
              { pn: "D5757065001700", desc: "R/H I/B Main Flap", qty: 6, highlight: false },
              { pn: "D54630052800200", desc: "Pylon Cover 413EL", qty: 6, highlight: false },
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", padding: "0.55vh 1.2vw", borderBottom: "0.1vw dashed rgba(125,211,252,0.12)", backgroundColor: row.highlight ? "rgba(125,211,252,0.07)" : "transparent", alignItems: "center" }}>
                <div style={{ flex: 2, fontSize: "0.72vw", color: row.highlight ? "#7DD3FC" : "rgba(224,242,254,0.55)", fontFamily: "'DM Mono', monospace", letterSpacing: "0.03vw" }}>{row.pn}</div>
                <div style={{ flex: 2.5, fontSize: "0.78vw", color: row.highlight ? "#FFFFFF" : "rgba(224,242,254,0.8)" }}>{row.desc}</div>
                <div style={{ flex: 0.7, fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1vw", color: row.highlight ? "#7DD3FC" : "rgba(224,242,254,0.7)", fontWeight: row.highlight ? 700 : 400, textAlign: "right" }}>{row.qty}</div>
              </div>
            ))}
          </div>

          {/* Right — key metrics */}
          <div style={{ flex: 0.9, display: "flex", flexDirection: "column", gap: "2vh" }}>
            <div style={{ padding: "1.5vw", border: "0.15vw solid #7DD3FC", backgroundColor: "rgba(125,211,252,0.07)" }}>
              <div style={{ fontSize: "0.78vw", color: "rgba(224,242,254,0.65)", marginBottom: "0.8vh", letterSpacing: "0.1vw" }}>TOTAL PARTS SUPPLIED</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.2vw", color: "#FFFFFF", lineHeight: 1, fontWeight: 700 }}>601+</div>
              <div style={{ fontSize: "0.68vw", color: "rgba(224,242,254,0.45)", marginTop: "0.6vh", letterSpacing: "0.08vw" }}>SINCE 2013</div>
            </div>
            <div style={{ padding: "1.5vw", border: "0.1vw solid rgba(125,211,252,0.4)", backgroundColor: "rgba(125,211,252,0.03)" }}>
              <div style={{ fontSize: "0.78vw", color: "rgba(224,242,254,0.65)", marginBottom: "0.8vh", letterSpacing: "0.1vw" }}>RMAs RAISED</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.2vw", color: "#FFFFFF", lineHeight: 1, fontWeight: 700 }}>12</div>
              <div style={{ fontSize: "0.68vw", color: "rgba(224,242,254,0.45)", marginTop: "0.6vh", letterSpacing: "0.08vw" }}>ACROSS ALL BA TRANSACTIONS INCLUDING UNUSED UNITS</div>
            </div>
            <div style={{ padding: "1.5vw", border: "0.1vw solid rgba(125,211,252,0.4)", backgroundColor: "rgba(125,211,252,0.03)" }}>
              <div style={{ fontSize: "0.78vw", color: "rgba(224,242,254,0.65)", marginBottom: "0.8vh", letterSpacing: "0.1vw" }}>YEARS AS BA SUPPLIER</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.2vw", color: "#FFFFFF", lineHeight: 1, fontWeight: 700 }}>Since 2005</div>
              <div style={{ fontSize: "0.68vw", color: "rgba(224,242,254,0.45)", marginTop: "0.6vh", letterSpacing: "0.08vw" }}>CONTINUOUS PARTNERSHIP SINCE 2013</div>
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
    </div>
  );
}
