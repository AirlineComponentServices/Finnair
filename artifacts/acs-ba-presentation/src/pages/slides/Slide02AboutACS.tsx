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

export default function Slide02AboutACS() {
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
        <span>SECTION B — COMPANY PROFILE</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>

      {/* Content area */}
      <div style={{ position: "absolute", top: "14vh", left: "8vw", width: "84vw", height: "74vh", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Slide header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3.5vh", borderBottom: "0.1vh solid rgba(125,211,252,0.3)", paddingBottom: "2vh" }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>
              About ACS
            </h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 01 — COMPANY OVERVIEW
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>SPEC: ACS-PROFILE</div>
            <div>STATUS: ACTIVE</div>
          </div>
        </div>

        {/* Two-column layout */}
        <div style={{ display: "flex", gap: "4vw", flex: 1 }}>

          {/* Left — text pillars */}
          <div style={{ flex: 1.1, display: "flex", flexDirection: "column", gap: "3vh" }}>
            <div style={{ position: "relative", paddingLeft: "2vw" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: "0.25vw", height: "100%", backgroundColor: "#7DD3FC" }} />
              <h3 style={{ fontSize: "1.3vw", color: "#FFFFFF", margin: "0 0 0.8vh 0", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "0.02vw" }}>Who We Are</h3>
              <p style={{ fontSize: "1.05vw", color: "rgba(224,242,254,0.8)", lineHeight: 1.65, margin: 0 }}>
                Airline Component Services Ltd. (ACS) is a specialist MRO supplier of aircraft structural components, delivering high-quality, airworthy parts to operators and MRO facilities worldwide.
              </p>
            </div>
            <div style={{ position: "relative", paddingLeft: "2vw" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: "0.25vw", height: "100%", backgroundColor: "rgba(125,211,252,0.4)" }} />
              <h3 style={{ fontSize: "1.3vw", color: "#FFFFFF", margin: "0 0 0.8vh 0", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "0.02vw" }}>Capabilities</h3>
              <p style={{ fontSize: "1.05vw", color: "rgba(224,242,254,0.8)", lineHeight: 1.65, margin: 0 }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ornare libero sit amet felis fermentum, vitae fringilla ligula pulvinar. Capabilities detail to be provided.
              </p>
            </div>
            <div style={{ position: "relative", paddingLeft: "2vw" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: "0.25vw", height: "100%", backgroundColor: "rgba(125,211,252,0.4)" }} />
              <h3 style={{ fontSize: "1.3vw", color: "#FFFFFF", margin: "0 0 0.8vh 0", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "0.02vw" }}>Approvals & Certifications</h3>
              <p style={{ fontSize: "1.05vw", color: "rgba(224,242,254,0.8)", lineHeight: 1.65, margin: 0 }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Certifications and regulatory approvals detail to be provided.
              </p>
            </div>
          </div>

          {/* Right — key stats panel */}
          <div style={{ flex: 0.9, display: "flex", flexDirection: "column", gap: "2.5vh" }}>
            <div style={{ border: "0.1vw solid rgba(125,211,252,0.35)", backgroundColor: "rgba(125,211,252,0.05)", padding: "0 0 0 0", overflow: "hidden" }}>
              <div style={{ borderBottom: "0.1vw solid rgba(125,211,252,0.3)", padding: "0.6vh 1vw", fontSize: "0.72vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>SPEC — KEY FIGURES</div>
              <div style={{ padding: "1.5vw 1.5vw 1.5vw 1.5vw", display: "flex", flexDirection: "column", gap: "2.2vh" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)", paddingBottom: "1.5vh" }}>
                  <span style={{ fontSize: "0.85vw", color: "rgba(224,242,254,0.65)", letterSpacing: "0.08vw" }}>YEARS IN OPERATION</span>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.2vw", color: "#FFFFFF", fontWeight: 700 }}>TBC</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)", paddingBottom: "1.5vh" }}>
                  <span style={{ fontSize: "0.85vw", color: "rgba(224,242,254,0.65)", letterSpacing: "0.08vw" }}>COMPONENT TYPES STOCKED</span>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.2vw", color: "#FFFFFF", fontWeight: 700 }}>TBC</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "0.1vw dashed rgba(125,211,252,0.2)", paddingBottom: "1.5vh" }}>
                  <span style={{ fontSize: "0.85vw", color: "rgba(224,242,254,0.65)", letterSpacing: "0.08vw" }}>ACTIVE AIRLINE CLIENTS</span>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.2vw", color: "#FFFFFF", fontWeight: 700 }}>TBC</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: "0.85vw", color: "rgba(224,242,254,0.65)", letterSpacing: "0.08vw" }}>APPROVALS HELD</span>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.2vw", color: "#FFFFFF", fontWeight: 700 }}>TBC</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "auto" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 02/08</div>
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
