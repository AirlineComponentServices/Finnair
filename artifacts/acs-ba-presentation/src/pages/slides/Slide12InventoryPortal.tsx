import portalImg from "@assets/Untitled_design_(5)_1778686393924.png";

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

export default function Slide12InventoryPortal() {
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
        <span>SECTION G — INVENTORY ACCESS</span>
        <span style={{ borderTop: "0.1vh solid #7DD3FC", width: "10vw" }} />
        <span>|</span>
      </div>
      {/* ACS Logo */}
      <img src={import.meta.env.BASE_URL + "acs-logo.png"} alt="ACS" crossOrigin="anonymous" style={{ position: "absolute", top: "4vh", right: "4vw", height: "16vh", opacity: 0.85 }} />
      {/* Content */}
      <div style={{ position: "absolute", top: "14vh", left: "8vw", width: "84vw", height: "74vh", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5vh", borderBottom: "0.1vh solid rgba(125,211,252,0.3)", paddingBottom: "1.8vh" }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3.8vw", fontWeight: 700, margin: 0, textTransform: "uppercase", letterSpacing: "-0.1vw", color: "#FFFFFF", textShadow: "0.1vw 0.1vw 0 rgba(125,211,252,0.2)" }}>
              ACS Inventory Portal
            </h2>
            <div style={{ fontSize: "0.85vw", color: "#7DD3FC", letterSpacing: "0.12vw", marginTop: "0.6vh" }}>
              FIG. 06 — GLOBAL INVENTORY — LIVE STOCK ACCESS FOR FINNAIR
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.78vw", color: "rgba(224,242,254,0.6)", letterSpacing: "0.1vw" }}>
            <div>UPDATED: DAILY 09:00am</div>
            <div style={{ color: "#7DD3FC" }}>7 DAYS / 365</div>
          </div>
        </div>

        {/* Two columns */}
        <div style={{ display: "flex", gap: "3.5vw", flex: 1, minHeight: 0 }}>

          {/* Left — portal screenshot */}
          <div style={{ flex: 1.45, display: "flex", flexDirection: "column", gap: "1.2vh", minHeight: 0 }}>
            <div style={{ border: "0.1vw solid rgba(125,211,252,0.4)", overflow: "hidden", flex: 1, position: "relative" }}>
              <img
                src={portalImg}
                alt="ACS Global Inventory Portal"
                crossOrigin="anonymous"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top left", display: "block" }}
              />
            </div>
          </div>

          {/* Right — access details + features */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1.5vh", minHeight: 0 }}>

            {/* BA Logins + QR */}
            <div style={{ border: "0.1vw solid rgba(125,211,252,0.35)", backgroundColor: "rgba(125,211,252,0.04)", display: "flex", flexShrink: 0 }}>
              {/* Logins column */}
              <div style={{ flex: 1, borderRight: "0.1vw solid rgba(125,211,252,0.25)" }}>
                <div style={{ borderBottom: "0.1vw solid rgba(125,211,252,0.3)", padding: "0.5vh 1vw", fontSize: "0.68vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>
                  BA PORTAL LOGINS — 3 LOCATIONS
                </div>
                <div style={{ padding: "1.2vh 1vw", display: "flex", flexDirection: "column", gap: "1vh" }}>

                  {[
                    { user: "BAEG", loc: "British Airways (Gatwick)" },
                    { user: "BALHR", loc: "British Airways (Heathrow)" },
                    { user: "BAMG", loc: "British Airways (Glasgow)" },
                  ].map((row, i, arr) => (
                    <div key={row.user} style={{ display: "flex", alignItems: "center", gap: "0.9vw", borderBottom: i < arr.length - 1 ? "0.1vw dashed rgba(125,211,252,0.15)" : "none", paddingBottom: i < arr.length - 1 ? "1vh" : 0 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "0.7vw", color: "rgba(224,242,254,0.55)", letterSpacing: "0.05vw", marginBottom: "0.3vh" }}>{row.loc}</div>
                        <div style={{ display: "flex", gap: "0.8vw", alignItems: "center" }}>
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: "0.55vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>USER</div>
                            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.05vw", fontWeight: 700, color: "#FFFFFF" }}>{row.user}</div>
                          </div>
                          <div style={{ width: "0.1vw", height: "3vh", backgroundColor: "rgba(125,211,252,0.3)" }} />
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: "0.55vw", color: "#7DD3FC", letterSpacing: "0.1vw" }}>PASSWORD</div>
                            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.05vw", fontWeight: 700, color: "#FFFFFF" }}>Airbus1</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
              {/* QR column */}
              <div style={{ width: "13vw", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1vh 0.8vw", gap: "0.5vh", backgroundColor: "rgba(125,211,252,0.06)" }}>
                <div style={{ fontSize: "0.6vw", color: "#7DD3FC", letterSpacing: "0.12vw", textAlign: "center" }}>SCAN TO LOG IN</div>
                <div style={{ padding: "0.4vw", backgroundColor: "#FFFFFF", border: "0.1vw solid #7DD3FC" }}>
                  <img src={import.meta.env.BASE_URL + "qr-portal-login.png"} alt="Portal Login QR" crossOrigin="anonymous" style={{ width: "9vw", height: "9vw", display: "block" }} />
                </div>
                <div style={{ fontSize: "0.55vw", color: "rgba(224,242,254,0.6)", textAlign: "center", letterSpacing: "0.05vw", lineHeight: 1.3 }}>inventoryportal.<br/>airlinecomponentservices.com</div>
                <a href="https://inventoryportal.airlinecomponentservices.com/login" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62vw", fontWeight: 700, letterSpacing: "0.08vw", color: "#0F2537", backgroundColor: "#7DD3FC", padding: "0.4vh 0.9vw", textDecoration: "none", whiteSpace: "nowrap", position: "relative", zIndex: 5 }}>↗ OPEN PORTAL</a>
              </div>
            </div>

            {/* Key features */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1vh", flex: 1, minHeight: 0 }}>

              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start", position: "relative", paddingLeft: "1.2vw" }}>
                <div style={{ position: "absolute", left: 0, top: "0.3vh", width: "0.25vw", height: "calc(100% - 0.3vh)", backgroundColor: "#7DD3FC" }} />
                <div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1vw", color: "#FFFFFF", fontWeight: 600, marginBottom: "0.3vh" }}>Live Stock Visibility</div>
                  <div style={{ fontSize: "0.82vw", color: "rgba(224,242,254,0.75)", lineHeight: 1.55 }}>Stock values updated every morning — 7 days a week, 365 days a year. Instantly see what ACS has serviceable and available.</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start", position: "relative", paddingLeft: "1.2vw" }}>
                <div style={{ position: "absolute", left: 0, top: "0.3vh", width: "0.25vw", height: "calc(100% - 0.3vh)", backgroundColor: "rgba(125,211,252,0.45)" }} />
                <div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1vw", color: "#FFFFFF", fontWeight: 600, marginBottom: "0.3vh" }}>Smart Part Search</div>
                  <div style={{ fontSize: "0.82vw", color: "rgba(224,242,254,0.75)", lineHeight: 1.55 }}>Any part number search not in stock automatically alerts the ACS customer service team to source it on your behalf.</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start", position: "relative", paddingLeft: "1.2vw" }}>
                <div style={{ position: "absolute", left: 0, top: "0.3vh", width: "0.25vw", height: "calc(100% - 0.3vh)", backgroundColor: "rgba(125,211,252,0.45)" }} />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", marginBottom: "0.3vh" }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1vw", color: "#FFFFFF", fontWeight: 600 }}>Tailored Finnair View</div>
                    <div style={{ padding: "0.2vh 0.6vw", border: "0.1vw solid rgba(125,211,252,0.5)", fontSize: "0.6vw", color: "#7DD3FC", letterSpacing: "0.08vw" }}>IN PROGRESS</div>
                  </div>
                  <div style={{ fontSize: "0.82vw", color: "rgba(224,242,254,0.75)", lineHeight: 1.55 }}>Finnair account being configured to display only relevant stock for your specific fleet.</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "0.1vh solid rgba(125,211,252,0.3)", paddingTop: "1.5vh", marginTop: "1.5vh" }}>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DRAWN BY: AIRLINE COMPONENT SERVICES LTD.</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>DATE: 2026</div>
          <div style={{ fontSize: "0.75vw", color: "rgba(224,242,254,0.5)", letterSpacing: "0.1vw" }}>SHEET: 10/11</div>
        </div>
      </div>
    </div>
  );
}
