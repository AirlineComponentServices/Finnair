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

const cards = [
  {
    label: "BADC — 1 HOUR DISPATCH",
    title: "AOG-Ready Despatch, Free of Charge",
    detail: "All orders shipped from ACS UK HQ are despatched within one hour for BADC — at no charge to British Airways.",
    metric: "≤ 1 HR",
    metricLabel: "ORDER → DESPATCH",
  },
  {
    label: "EXTENDED RETURN CORE AGREEMENT",
    title: "Longer Than Any Other Airline",
    detail: "BA holds an extended return core agreement with ACS — longer than any other operator we work with. More time to remove, ship and reconcile cores.",
    metric: "BA",
    metricLabel: "LONGEST WINDOW",
  },
  {
    label: "BRITISH AIRWAYS MPD TASKS",
    title: "Maintenance Planning Document Compliance",
    detail: "MPD tasks completed during repairs — example: BA Elevator tip caps and internal inspection — performed before delivery.",
    metric: "MPDC",
    metricLabel: "DONE AT REPAIR",
  },
];

export default function Slide02bACSBARelationship() {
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
        <span>SECTION C — ACS × BRITISH AIRWAYS</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>

      {/* ACS Logo */}
      <img src={import.meta.env.BASE_URL + "acs-logo.png"} alt="ACS" style={{ position: "absolute", top: "4vh", right: "4vw", height: "16vh", opacity: 0.85 }} />

      {/* Content area */}
      <div style={{ position: "absolute", top: "14vh", left: "8vw", width: "84vw", height: "74vh", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Slide header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5vh", borderBottom: "0.1vh solid rgba(125,211,252,0.3)", paddingBottom: "1.8vh" }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>
              The ACS × BA Relationship
            </h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.8vh" }}>
              FIG. 02 — WHY THIS PARTNERSHIP IS UNIQUE
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>STATUS: ACTIVE PARTNER</div>
            <div style={{ color: "#7DD3FC" }}>BUILT AROUND BA</div>
          </div>
        </div>

        {/* Founder callout — IMPORTANT */}
        <div style={{ display: "flex", alignItems: "stretch", border: "0.15vw solid #7DD3FC", backgroundColor: "rgba(125,211,252,0.08)", marginBottom: "3vh", overflow: "hidden" }}>
          {/* Left ribbon */}
          <div style={{ backgroundColor: "#7DD3FC", color: "#0F2537", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 1.5vw", minWidth: "11vw" }}>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8vw", fontWeight: 700, letterSpacing: "0.3vw" }}>IMPORTANT</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.6vw", fontWeight: 700, letterSpacing: "-0.05vw" }}>FOUNDING</div>
          </div>
          {/* Body */}
          <div style={{ flex: 1, padding: "2vh 2vw", display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.6vh" }}>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.6vw", color: "#FFFFFF", fontWeight: 700, lineHeight: 1.25 }}>
              Founded by a former British Airways structural engineer.
            </div>
            <div style={{ fontSize: "1vw", color: "rgba(224,242,254,0.85)", lineHeight: 1.55 }}>
              ACS was built from the ground up on a deep, first-hand understanding of British Airways' needs and requirements — fleet, processes, paperwork and people.
            </div>
          </div>
        </div>

        {/* Three benefit cards */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2vw" }}>
          {cards.map((c, i) => (
            <div
              key={i}
              style={{
                border: "0.1vw solid rgba(125,211,252,0.35)",
                backgroundColor: "rgba(125,211,252,0.04)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Header strip */}
              <div style={{ borderBottom: "0.1vw solid rgba(125,211,252,0.3)", padding: "0.7vh 1.2vw", backgroundColor: "rgba(125,211,252,0.07)" }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72vw", color: "#7DD3FC", letterSpacing: "0.12vw", fontWeight: 600 }}>
                  {c.label}
                </div>
              </div>
              {/* Metric */}
              <div style={{ padding: "1.8vh 1.5vw 0.5vh 1.5vw", display: "flex", alignItems: "baseline", gap: "1vw" }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.6vw", color: "#FFFFFF", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.05vw" }}>
                  {c.metric}
                </div>
                <div style={{ fontSize: "0.7vw", color: "#7DD3FC", letterSpacing: "0.12vw" }}>
                  {c.metricLabel}
                </div>
              </div>
              {/* Body */}
              <div style={{ padding: "1vh 1.5vw 1.8vh 1.5vw", flex: 1, display: "flex", flexDirection: "column", gap: "0.8vh", position: "relative" }}>
                <div style={{ position: "absolute", left: "1.5vw", top: 0, width: "2.5vw", borderTop: "0.15vh solid #7DD3FC" }} />
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.15vw", color: "#FFFFFF", fontWeight: 600, marginTop: "1vh", lineHeight: 1.3 }}>
                  {c.title}
                </div>
                <div style={{ fontSize: "0.95vw", color: "rgba(224,242,254,0.8)", lineHeight: 1.55 }}>
                  {c.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.8vh", marginTop: "2.5vh" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 03/11</div>
        </div>
      </div>
    </div>
  );
}
