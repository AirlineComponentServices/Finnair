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
      {/* Background image — clean wing, no embedded text */}
      <img
        src={import.meta.env.BASE_URL + "thanks-bg.png?v=2"}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Dark navy gradient — keep image visible at top, darker at bottom for content */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(15,37,55,0.15) 0%, rgba(15,37,55,0.55) 50%, rgba(15,37,55,0.92) 100%)" }} />

      {/* Subtle blueprint grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.15, pointerEvents: "none",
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
      <div style={{ position: "absolute", top: "4vh", left: "50vw", transform: "translateX(-50%)", fontSize: "0.8vw", color: "#7DD3FC", display: "flex", alignItems: "center", gap: "1vw", letterSpacing: "0.15vw", textShadow: "0 0 0.4vw rgba(15,37,55,0.8)" }}>
        <span>|</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>SECTION L — CLOSE</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>

      {/* Smaller THANK YOU heading — top */}
      <div style={{ position: "absolute", top: "16vh", left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: "1.8vh" }}>
        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "3.4vw",
          fontWeight: 700,
          margin: 0,
          textTransform: "uppercase",
          letterSpacing: "-0.1vw",
          color: "#FFFFFF",
          lineHeight: 0.95,
          textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.3), 0 0 0.8vw rgba(15,37,55,0.6)",
        }}>
          Thank You
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: "1.2vw" }}>
          <span style={{ borderTop: "0.15vh solid #7DD3FC", width: "5vw" }} />
          <span style={{ fontSize: "0.85vw", color: "#FFFFFF", letterSpacing: "0.3vw", fontWeight: 500 }}>QUESTIONS WELCOME</span>
          <span style={{ borderTop: "0.15vh solid #7DD3FC", width: "5vw" }} />
        </div>
      </div>

      {/* Hero co-brand logo */}
      <div style={{ position: "absolute", top: "36vh", left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <img
          src={import.meta.env.BASE_URL + "acs-ba-logo-v2.png"}
          alt="ACS x British Airways"
          style={{ height: "32vh", maxWidth: "70vw", objectFit: "contain", filter: "drop-shadow(0 0.5vh 1vh rgba(15,37,55,0.7))" }}
        />
      </div>

      {/* Lower content block */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "74vh", bottom: "12vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", gap: "1.8vh", textAlign: "center", padding: "0 8vw" }}>
        {/* Contact strip */}
        <div style={{ display: "flex", gap: "3vw", alignItems: "center", border: "0.1vw solid rgba(125,211,252,0.5)", padding: "1.5vh 3vw", backgroundColor: "rgba(15,37,55,0.7)" }}>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: "0.7vw", color: "#7DD3FC", letterSpacing: "0.15vw" }}>NEXT STEP</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.25vw", color: "#FFFFFF", fontWeight: 600 }}>Discuss BA requirements & portal access</div>
          </div>
          <div style={{ width: "0.1vw", height: "5vh", backgroundColor: "rgba(125,211,252,0.4)" }} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: "0.7vw", color: "#7DD3FC", letterSpacing: "0.15vw" }}>CONTACT</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.25vw", color: "#FFFFFF", fontWeight: 600 }}>Airline Component Services Ltd.</div>
          </div>
        </div>

        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4vw", color: "#FFFFFF", letterSpacing: "0.25vw", marginTop: "1.2vh", fontWeight: 600 }}>
          GLOBAL INVENTORY  ·  TECHNICAL EXPERTISE  ·  AOG SUPPORT  ·  COMMITTED TO QUALITY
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
