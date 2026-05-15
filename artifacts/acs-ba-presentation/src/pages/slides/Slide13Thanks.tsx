const BP_BG: React.CSSProperties = {
  width: "100vw",
  height: "100vh",
  overflow: "hidden",
  backgroundColor: "#0F2537",
  color: "#E0F2FE",
  fontFamily: "'DM Mono', monospace",
  position: "relative",
  boxSizing: "border-box",
};

export default function Slide13Thanks() {
  return (
    <div style={BP_BG}>
      {/* Background image */}
      <img
        src={import.meta.env.BASE_URL + "thanks-bg.png"}
        alt="ACS x British Airways"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Dark overlay for legibility — strong, since image has its own logos/text */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(15,37,55,0.85) 0%, rgba(15,37,55,0.7) 50%, rgba(15,37,55,0.92) 100%)" }} />

      {/* Blueprint grid overlay (subtle) */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.18, pointerEvents: "none",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.08) 0.1vh, transparent 0.1vh), linear-gradient(90deg, rgba(255,255,255,0.08) 0.1vw, transparent 0.1vw)",
        backgroundSize: "5vw 5vw, 5vw 5vw",
      }} />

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
        <span>SECTION L — CLOSE</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>

      {/* Centered content */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3vh", textAlign: "center", padding: "0 10vw", paddingTop: "12vh" }}>
        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "11vw",
          fontWeight: 700,
          margin: 0,
          textTransform: "uppercase",
          letterSpacing: "-0.4vw",
          color: "#FFFFFF",
          lineHeight: 0.95,
          textShadow: "0.2vw 0.2vw 0 rgba(125,211,252,0.25)",
        }}>
          Thank You
        </h1>

        <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
          <span style={{ borderTop: "0.15vh solid #7DD3FC", width: "8vw" }} />
          <span style={{ fontSize: "1.1vw", color: "#FFFFFF", letterSpacing: "0.2vw" }}>QUESTIONS WELCOME</span>
          <span style={{ borderTop: "0.15vh solid #7DD3FC", width: "8vw" }} />
        </div>

        {/* Contact strip */}
        <div style={{ marginTop: "4vh", display: "flex", gap: "3vw", alignItems: "center", border: "0.1vw solid rgba(125,211,252,0.5)", padding: "2vh 3vw", backgroundColor: "rgba(15,37,55,0.55)" }}>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: "0.7vw", color: "#7DD3FC", letterSpacing: "0.15vw" }}>NEXT STEP</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.3vw", color: "#FFFFFF", fontWeight: 600 }}>Discuss BA requirements & portal access</div>
          </div>
          <div style={{ width: "0.1vw", height: "5vh", backgroundColor: "rgba(125,211,252,0.4)" }} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: "0.7vw", color: "#7DD3FC", letterSpacing: "0.15vw" }}>CONTACT</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.3vw", color: "#FFFFFF", fontWeight: 600 }}>Airline Component Services Ltd.</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: "absolute", bottom: "5vh", left: "8vw", right: "8vw", display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh" }}>
        <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.7)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
        <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.7)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
        <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.7)", letterSpacing: "0.1vw" }}>SHEET: 10/10</div>
      </div>
    </div>
  );
}
