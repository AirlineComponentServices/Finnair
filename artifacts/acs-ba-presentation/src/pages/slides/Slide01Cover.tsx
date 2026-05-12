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

export default function Slide01Cover() {
  return (
    <div style={BP_BG}>
      {/* Outer solid border */}
      <div
        style={{
          position: "absolute",
          top: "2vh",
          left: "2vw",
          right: "2vw",
          bottom: "2vh",
          border: "0.2vw solid #7DD3FC",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "1vh",
            left: "1vw",
            right: "1vw",
            bottom: "1vh",
            border: "0.1vw dashed rgba(125,211,252,0.4)",
            boxSizing: "border-box",
          }}
        />
      </div>

      {/* Top crosshair — left */}
      <div style={{ position: "absolute", top: "10vh", left: "10vw", width: "2vw", height: "0.1vh", backgroundColor: "#7DD3FC" }} />
      <div style={{ position: "absolute", top: "calc(10vh - 1vw)", left: "10.95vw", width: "0.1vw", height: "2vw", backgroundColor: "#7DD3FC" }} />

      {/* Bottom crosshair — right */}
      <div style={{ position: "absolute", bottom: "10vh", right: "10vw", width: "2vw", height: "0.1vh", backgroundColor: "#7DD3FC" }} />
      <div style={{ position: "absolute", bottom: "calc(10vh - 1vw)", right: "10.95vw", width: "0.1vw", height: "2vw", backgroundColor: "#7DD3FC" }} />

      {/* Top dimension marker */}
      <div style={{ position: "absolute", top: "4vh", left: "50vw", transform: "translateX(-50%)", fontSize: "0.8vw", color: "#7DD3FC", display: "flex", alignItems: "center", gap: "1vw", letterSpacing: "0.15vw" }}>
        <span>|</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>SECTION A — TITLE</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>

      {/* Right side dimension marker */}
      <div style={{ position: "absolute", top: "50vh", right: "3vw", transform: "translateY(-50%) rotate(90deg)", fontSize: "0.75vw", color: "#7DD3FC", display: "flex", alignItems: "center", gap: "0.8vw", letterSpacing: "0.12vw", whiteSpace: "nowrap" }}>
        <span>|</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "12vw" }} />
        <span>SECT. 1</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "12vw" }} />
        <span>|</span>
      </div>

      {/* Main content area */}
      <div
        style={{
          position: "absolute",
          top: "18vh",
          left: "14vw",
          width: "72vw",
          height: "62vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        {/* Header row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: "1vw", color: "#7DD3FC", letterSpacing: "0.2vw", marginBottom: "1vh" }}>
              [ ACS ]
            </div>
            <div style={{ fontSize: "0.8vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.12vw" }}>
              AIRLINE COMPONENT SERVICES LTD.
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.8vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div style={{ marginBottom: "0.5vh" }}>CLIENT: BRITISH AIRWAYS</div>
            <div>REF: BA-2026-001</div>
          </div>
        </div>

        {/* Hero title */}
        <div style={{ position: "relative" }}>
          {/* Annotation lines */}
          <div style={{ position: "absolute", left: "-4.5vw", top: "4vh", width: "3.5vw", height: "0.1vh", backgroundColor: "#7DD3FC" }} />
          <div style={{ position: "absolute", left: "-4.5vw", top: "4vh", width: "0.1vw", height: "12vh", backgroundColor: "#7DD3FC" }} />

          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "7.5vw",
              fontWeight: 700,
              lineHeight: 0.88,
              margin: "0 0 2.5vh 0",
              textTransform: "uppercase",
              letterSpacing: "-0.25vw",
              color: "#FFFFFF",
              textShadow: "0.2vw 0.2vw 0 rgba(125,211,252,0.15)",
            }}
          >
            British
            <br />
            Airways
          </h1>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "2vw" }}>
            <div style={{ width: "2.5vw", height: "0.2vh", backgroundColor: "#7DD3FC", marginTop: "1.2vh", flexShrink: 0 }} />
            <p
              style={{
                fontSize: "1.3vw",
                fontWeight: 400,
                lineHeight: 1.55,
                color: "#E0F2FE",
                margin: 0,
                maxWidth: "42vw",
                letterSpacing: "0.02vw",
              }}
            >
              Airline Component Services — Key Parts Supply
              <br />
              <span style={{ color: "rgba(224,242,254,0.6)", fontSize: "1.1vw" }}>Prepared by ACS · May 2026</span>
            </p>
          </div>
        </div>

        {/* Footer strip */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.1vw" }}>
            DRAWN BY: AIRLINE COMPONENT SERVICES LTD.
          </div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.1vw" }}>
            DATE: 2026
          </div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.1vw" }}>
            SHEET: 01/08
          </div>
        </div>
      </div>

      {/* Bottom-right title block */}
      <div style={{ position: "absolute", bottom: "4vh", right: "4vw", width: "16vw", height: "9vh", border: "0.1vw solid #7DD3FC", display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, borderBottom: "0.1vw solid #7DD3FC", display: "flex", alignItems: "center", paddingLeft: "0.6vw", fontSize: "0.7vw", letterSpacing: "0.08vw" }}>
          APPR: ______________
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", paddingLeft: "0.6vw", fontSize: "0.7vw", letterSpacing: "0.08vw" }}>
          SCALE: NTS
        </div>
      </div>
    </div>
  );
}
