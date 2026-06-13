import TravellingDot from "@/components/TravellingDot";
import MobileNav from "@/components/MobileNav";

const MONO = "'IBM Plex Mono', monospace";
const PLAYFAIR = "'Playfair Display', serif";
const ABRIL = "'Abril Fatface', serif";

// A large white chalk smear wiped into a section background once scrolled past.
function ChalkSmear() {
  return (
    <div
      className="chalk chalk-smear"
      data-chalk
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "3%",
        top: "6%",
        width: "94%",
        height: "88%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

export default function Page() {
  return (
    <div
      style={{
        fontFamily: "'Source Serif 4', Georgia, serif",
        color: "#1D1B18",
        background: "#E9E4D7",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      {/* Travelling period + ink trail + scroll reveals (client) */}
      <TravellingDot />

      {/* Chalk texture filter — ragged brush edges + grainy chalk streaks */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute" }}
      >
        <defs>
          <filter
            id="chalk"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            {/* 1 — warp the shape's edges into a ragged brush outline */}
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014"
              numOctaves="2"
              seed="4"
              result="warp"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="warp"
              scale="20"
              xChannelSelector="R"
              yChannelSelector="G"
              result="rough"
            />
            {/* 2 — punch streaky chalk grain through the fill */}
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.025 0.34"
              numOctaves="3"
              seed="9"
              result="grain"
            />
            <feColorMatrix
              in="grain"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.25 0 0 0 -0.22"
              result="grainmask"
            />
            <feComposite in="rough" in2="grainmask" operator="in" />
          </filter>
          {/* Lightweight chalk grain for the large background smears — grain mask
              only, no displacement (displacement over big areas is too costly). */}
          <filter
            id="chalk-grain"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.22"
              numOctaves="2"
              seed="9"
              result="grain"
            />
            <feColorMatrix
              in="grain"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.1 0 0 0 -0.18"
              result="grainmask"
            />
            <feComposite in="SourceGraphic" in2="grainmask" operator="in" />
          </filter>
        </defs>
      </svg>

      {/* ============ DATELINE HEADER ============ */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "#E9E4D7",
          borderBottom: "1px solid #1D1B18",
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "0 48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 58,
            fontFamily: MONO,
            fontSize: 12,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <a
            href="#top"
            style={{ color: "#1D1B18", textDecoration: "none", fontWeight: 600 }}
          >
            Dennis&nbsp;Damalerio
          </a>
          <nav className="masthead-nav" style={{ display: "flex", gap: 32 }}>
            {[
              ["#about", "About"],
              ["#services", "Services"],
              ["#work", "Work"],
              ["#experience", "Experience"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="nav-link"
                style={{ color: "#1D1B18", textDecoration: "none" }}
              >
                {label}
              </a>
            ))}
          </nav>
          <span className="masthead-vol" style={{ color: "#5E646A" }}>
            Vol. 01 — June 2026
          </span>
          <MobileNav />
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section
        id="top"
        style={{
          position: "relative",
          borderBottom: "1px solid #1D1B18",
          overflow: "clip",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            left: -100,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "#8FA7BC",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            left: "44%",
            width: 150,
            height: 220,
            backgroundImage:
              "radial-gradient(circle, rgba(29,27,24,0.32) 1px, transparent 1.3px)",
            backgroundSize: "7px 7px",
            zIndex: 0,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1320,
            margin: "0 auto",
            padding: "72px 48px 0 48px",
            display: "grid",
            gridTemplateColumns: "7fr 5fr",
            gap: 64,
            alignItems: "end",
          }}
          className="hero-grid"
        >
          <div style={{ paddingBottom: 72 }}>
            <p
              style={{
                margin: "0 0 28px 0",
                fontFamily: MONO,
                fontSize: 12,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                borderTop: "1px solid #1D1B18",
                borderBottom: "1px solid #1D1B18",
                padding: "9px 2px",
                display: "inline-block",
              }}
            >
              Friday 12 June 2026&nbsp;&nbsp;·&nbsp;&nbsp;Issue No.
              01&nbsp;&nbsp;·&nbsp;&nbsp;Portfolio Edition
            </p>
            <h1
              style={{
                margin: 0,
                fontFamily: ABRIL,
                fontWeight: 400,
                fontSize: "clamp(96px, 13vw, 176px)",
                lineHeight: 0.92,
                letterSpacing: "-0.01em",
              }}
            >
              DD
              <span
                className="static-dot"
                data-dot-marker="0"
                data-dot-size="40"
                data-dot-color="#44637E"
                style={{
                  display: "inline-block",
                  width: 40,
                  height: 40,
                  marginLeft: 8,
                }}
              />
            </h1>
            <h2
              style={{
                margin: "28px 0 0 0",
                fontFamily: PLAYFAIR,
                fontWeight: 600,
                fontSize: "clamp(34px, 3.6vw, 52px)",
                lineHeight: 1.12,
                maxWidth: "15ch",
                textWrap: "pretty",
              }}
            >
              Amazon SEO, engineered into AI&nbsp;systems.
            </h2>

            <div
              style={{
                marginTop: 36,
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: 24,
                maxWidth: 560,
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 12,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  borderTop: "3px solid #1D1B18",
                  paddingTop: 10,
                  height: "fit-content",
                }}
              >
                The brief
              </span>
              <p
                style={{
                  margin: 0,
                  fontSize: 18,
                  lineHeight: 1.65,
                  borderTop: "1px solid #1D1B18",
                  paddingTop: 10,
                  textWrap: "pretty",
                }}
              >
                Dennis Damalerio is an Amazon SEO specialist who builds
                AI-powered systems and workflows — turning search data,
                listings, and operations into answers businesses can act on.
              </p>
            </div>

            <div
              style={{
                marginTop: 44,
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <a
                href="#work"
                className="btn-primary"
                style={{
                  fontFamily: MONO,
                  fontSize: 13,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  background: "#22303E",
                  color: "#E9E4D7",
                  textDecoration: "none",
                  padding: "16px 28px",
                  display: "inline-block",
                }}
              >
                Selected work ↓
              </a>
              <a
                href="#contact"
                className="btn-secondary"
                style={{
                  fontFamily: MONO,
                  fontSize: 13,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  background: "transparent",
                  color: "#1D1B18",
                  textDecoration: "none",
                  padding: "15px 28px",
                  display: "inline-block",
                  border: "1px solid #1D1B18",
                }}
              >
                Get in touch
              </a>
            </div>
          </div>

          <div style={{ position: "relative", alignSelf: "end" }}>
            <div
              style={{
                position: "absolute",
                top: -48,
                right: -36,
                width: 260,
                height: 260,
                borderRadius: "50%",
                background: "#8FA7BC",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: -56,
                bottom: 60,
                width: 200,
                height: 280,
                backgroundImage:
                  "radial-gradient(circle, rgba(29,27,24,0.35) 1px, transparent 1.3px)",
                backgroundSize: "6px 6px",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 36,
                left: 36,
                right: -28,
                bottom: -1,
                background: "#22303E",
                zIndex: 0,
              }}
            />
            <img
              src="/assets/portrait.png"
              alt="Portrait of Dennis Damalerio, editorial collage treatment"
              style={{
                position: "relative",
                zIndex: 1,
                display: "block",
                width: "100%",
                height: 620,
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
            {/* Eye waypoint — the dot docks here (turns chalk-white) before About */}
            <span
              data-dot-marker="1"
              data-dot-size="34"
              data-dot-color="#F4F1E8"
              style={{
                position: "absolute",
                zIndex: 3,
                left: "50%",
                top: "38%",
                width: 1,
                height: 1,
              }}
            />
            {/* Permanent chalk swipe wiped across the eyes once scrolled past */}
            <div
              className="chalk chalk-swipe"
              data-chalk
              aria-hidden="true"
              style={{
                position: "absolute",
                zIndex: 2,
                left: "9%",
                top: "29%",
                width: "78%",
                height: "21%",
                transform: "rotate(-7deg)",
              }}
            />
            <p
              style={{
                position: "absolute",
                zIndex: 2,
                left: -56,
                bottom: 18,
                margin: 0,
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                background: "#E9E4D7",
                border: "1px solid #1D1B18",
                padding: "8px 12px",
              }}
            >
              Fig. 01 — The operator
            </p>
          </div>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div
        aria-label="Amazon SEO, AI workflows, listing optimization, automation, business solutions, keyword strategy"
        style={{
          background: "#22303E",
          color: "#E9E4D7",
          borderBottom: "1px solid #1D1B18",
          overflow: "hidden",
          padding: "13px 0",
        }}
      >
        <div
          aria-hidden="true"
          className="marquee-track"
          style={{
            display: "flex",
            width: "max-content",
            animation: "marquee 36s linear infinite",
            fontFamily: MONO,
            fontSize: 13,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          <span>
            Amazon SEO&nbsp;&nbsp;✶&nbsp;&nbsp;AI workflows&nbsp;&nbsp;✶&nbsp;&nbsp;Listing
            optimization&nbsp;&nbsp;✶&nbsp;&nbsp;Automation&nbsp;&nbsp;✶&nbsp;&nbsp;Business
            solutions&nbsp;&nbsp;✶&nbsp;&nbsp;Keyword strategy&nbsp;&nbsp;✶&nbsp;&nbsp;
          </span>
          <span>
            Amazon SEO&nbsp;&nbsp;✶&nbsp;&nbsp;AI workflows&nbsp;&nbsp;✶&nbsp;&nbsp;Listing
            optimization&nbsp;&nbsp;✶&nbsp;&nbsp;Automation&nbsp;&nbsp;✶&nbsp;&nbsp;Business
            solutions&nbsp;&nbsp;✶&nbsp;&nbsp;Keyword strategy&nbsp;&nbsp;✶&nbsp;&nbsp;
          </span>
        </div>
      </div>

      {/* ============ ABOUT ============ */}
      <section
        id="about"
        style={{
          borderBottom: "1px solid #1D1B18",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <ChalkSmear />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1320,
            margin: "0 auto",
            padding: "88px 48px 96px 48px",
          }}
        >
          <div
            data-reveal="0"
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              borderBottom: "3px solid #1D1B18",
              paddingBottom: 14,
              marginBottom: 56,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: PLAYFAIR,
                fontWeight: 700,
                fontSize: 44,
              }}
            >
              About
              <span
                className="static-dot"
                data-dot-marker="2"
                data-dot-size="13"
                data-dot-color="#44637E"
                style={{
                  display: "inline-block",
                  width: 13,
                  height: 13,
                  marginLeft: 7,
                }}
              />
            </h3>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 12,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#5E646A",
              }}
            >
              No. 01 — The profile
            </span>
          </div>

          <div
            className="about-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 280px",
              gap: 56,
            }}
          >
            <p
              data-reveal="80"
              style={{
                margin: 0,
                fontSize: 18,
                lineHeight: 1.72,
                textWrap: "pretty",
              }}
            >
              <span
                style={{
                  float: "left",
                  fontFamily: ABRIL,
                  fontSize: 86,
                  lineHeight: 0.72,
                  padding: "10px 14px 2px 0",
                }}
              >
                F
              </span>
              or years, my job was getting products found on Amazon — keyword
              research, listing optimization, and the slow, careful work of
              climbing search rankings. That work taught me something more
              valuable than rankings: most business problems are really{" "}
              <em style={{ fontFamily: PLAYFAIR }}>systems problems</em> wearing
              a disguise.
            </p>
            <p
              data-reveal="160"
              style={{
                margin: 0,
                fontSize: 18,
                lineHeight: 1.72,
                textWrap: "pretty",
              }}
            >
              So I started building the systems. Today I design AI-powered
              workflows that do the heavy lifting — research that runs itself,
              listings that improve on a schedule, operations that answer their
              own questions. My goal is simple: leverage AI to give businesses
              solutions, not more dashboards to babysit.
            </p>

            <div
              data-reveal="240"
              style={{ display: "flex", flexDirection: "column", gap: 0 }}
            >
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    right: -12,
                    bottom: -12,
                    background: "#8FA7BC",
                  }}
                />
                <img
                  src="/assets/skyline.png"
                  alt="Vintage halftone city skyline"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: "relative",
                    display: "block",
                    width: "100%",
                    height: 300,
                    objectFit: "cover",
                    filter: "grayscale(1) contrast(1.05)",
                  }}
                />
              </div>
              <p
                style={{
                  margin: "26px 0 0 0",
                  fontFamily: MONO,
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#5E646A",
                }}
              >
                Fig. 02 — The long view
              </p>
              <dl style={{ margin: "18px 0 0 0", fontSize: 14 }}>
                {[
                  ["Focus", "Amazon SEO × AI systems", false],
                  ["Approach", "Systems over busywork", false],
                  ["Status", "Open for projects", true],
                ].map(([dt, dd, last]) => (
                  <div
                    key={dt as string}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      borderTop: "1px solid #1D1B18",
                      borderBottom: last ? "1px solid #1D1B18" : undefined,
                      padding: "10px 0",
                    }}
                  >
                    <dt
                      style={{
                        fontFamily: MONO,
                        fontSize: 11,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "#5E646A",
                      }}
                    >
                      {dt}
                    </dt>
                    <dd style={{ margin: 0, textAlign: "right" }}>{dd}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section
        id="services"
        style={{
          borderBottom: "1px solid #1D1B18",
          background: "#F0ECE0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <ChalkSmear />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1320,
            margin: "0 auto",
            padding: "88px 48px 96px 48px",
          }}
        >
          <div
            data-reveal="0"
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              borderBottom: "3px solid #1D1B18",
              paddingBottom: 14,
              marginBottom: 56,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: PLAYFAIR,
                fontWeight: 700,
                fontSize: 44,
              }}
            >
              What I do
              <span
                className="static-dot"
                data-dot-marker="3"
                data-dot-size="13"
                data-dot-color="#44637E"
                style={{
                  display: "inline-block",
                  width: 13,
                  height: 13,
                  marginLeft: 7,
                }}
              />
            </h3>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 12,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#5E646A",
              }}
            >
              No. 02 — The services
            </span>
          </div>

          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 48,
            }}
          >
            {[
              {
                num: "01",
                color: "#8FA7BC",
                title: "Amazon SEO & listings",
                body: "Keyword strategy, listing optimization, and rank growth for marketplace sellers — grounded in search data, not guesswork.",
                tag: "Keywords · Listings · Rank tracking",
                delay: "0",
              },
              {
                num: "02",
                color: "#44637E",
                title: "AI systems & workflows",
                body: "Custom AI agents and automation pipelines that take repetitive work off your team's plate — built, documented, and handed over.",
                tag: "Agents · Automation · Integration",
                delay: "120",
              },
              {
                num: "03",
                color: "#22303E",
                title: "AI business solutions",
                body: "Consulting for teams who know AI should be solving their problem but not how — I scope it, prove it, and ship the answer.",
                tag: "Strategy · Prototyping · Delivery",
                delay: "240",
              },
            ].map((s) => (
              <article
                key={s.num}
                data-reveal={s.delay}
                style={{ borderTop: "1px solid #1D1B18", paddingTop: 24 }}
              >
                <span
                  style={{
                    fontFamily: ABRIL,
                    fontSize: 58,
                    color: s.color,
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </span>
                <h4
                  style={{
                    margin: "18px 0 14px 0",
                    fontFamily: PLAYFAIR,
                    fontWeight: 700,
                    fontSize: 27,
                    lineHeight: 1.2,
                  }}
                >
                  {s.title}
                </h4>
                <p
                  style={{
                    margin: "0 0 22px 0",
                    fontSize: 16,
                    lineHeight: 1.65,
                    color: "#3A3935",
                    textWrap: "pretty",
                  }}
                >
                  {s.body}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontFamily: MONO,
                    fontSize: 11,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#5E646A",
                  }}
                >
                  {s.tag}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SELECTED WORK ============ */}
      <section id="work" style={{ borderBottom: "1px solid #1D1B18" }}>
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "88px 48px 104px 48px",
          }}
        >
          <div
            data-reveal="0"
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              borderBottom: "3px solid #1D1B18",
              paddingBottom: 14,
              marginBottom: 64,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: PLAYFAIR,
                fontWeight: 700,
                fontSize: 44,
              }}
            >
              Selected work
              <span
                className="static-dot"
                data-dot-marker="4"
                data-dot-size="13"
                data-dot-color="#44637E"
                style={{
                  display: "inline-block",
                  width: 13,
                  height: 13,
                  marginLeft: 7,
                }}
              />
            </h3>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 12,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#5E646A",
              }}
            >
              No. 03 — The evidence
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 96 }}>
            {[
              {
                marker: "5",
                meta: "2025 · Amazon SEO · ",
                no: "№ 01",
                title: "Keyword Rank Tracker",
                desc: "A keyword and competitor rank-tracking workbook that benchmarks a product against the top brands in its category and tracks ranking movement across hundreds of search terms.",
                img: "/assets/Annotation 2026-06-13 114213.png",
                imageLeft: false,
                backing: { type: "solid", color: "#8FA7BC" },
              },
              {
                marker: "6",
                meta: "2025 · AI Systems · ",
                no: "№ 02",
                title: "Listing Localization Agent",
                desc: "An AI agent that localizes Amazon listings for new markets — pulling in-market keyword research and rewriting titles, bullets, and backend terms language by language.",
                img: "/assets/Annotation 2026-06-13 114830.png",
                imageLeft: true,
                backing: { type: "solid", color: "#22303E" },
              },
              {
                marker: "7",
                meta: "2026 · AI Automation · ",
                no: "№ 03",
                title: "Perpetual Content Studio",
                desc: "A four-stage agentic pipeline — social listening, competitor intel, content generation, and brand review — that turns live trends into ready-to-publish social content.",
                img: "/assets/Annotation 2026-06-13 114939.png",
                imageLeft: false,
                backing: { type: "halftone" },
              },
              {
                marker: "8",
                meta: "2026 · AI Automation · ",
                no: "№ 04",
                title: "Perpetual · Calendar → Asana",
                desc: "The same studio from another angle: approved briefs sync straight from the content calendar into Asana as scheduled tasks — closing the gap between AI planning and the team's board, with no manual handoff.",
                img: "/assets/Annotation 2026-06-13 114959.png",
                imageLeft: true,
                backing: { type: "solid", color: "#44637E" },
              },
              {
                marker: "9",
                meta: "2026 · AI Solutions · ",
                no: "№ 05",
                title: "Influencer Lead Dashboard",
                desc: "A lead-generation pipeline that finds and enriches niche influencer profiles — surfacing emails and confidence scores, ready to export for outreach.",
                img: "/assets/Annotation 2026-06-13 115125.png",
                imageLeft: false,
                backing: { type: "solid", color: "#8FA7BC" },
              },
            ].map((p) => {
              const textBlock = (
                <div>
                  <p
                    style={{
                      margin: "0 0 10px 0",
                      fontFamily: MONO,
                      fontSize: 12,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#5E646A",
                    }}
                  >
                    {p.meta}
                    <span style={{ color: "#44637E" }}>{p.no}</span>
                    <span
                      data-dot-marker={p.marker}
                      data-dot-size="11"
                      data-dot-color="#44637E"
                      style={{
                        display: "inline-block",
                        width: 11,
                        height: 11,
                        marginLeft: 8,
                      }}
                    />
                  </p>
                  <h4 style={{ margin: "0 0 16px 0" }}>
                    <a
                      href="#work"
                      className="project-title"
                      style={{
                        fontFamily: PLAYFAIR,
                        fontWeight: 700,
                        fontSize: 42,
                        lineHeight: 1.1,
                        color: "#1D1B18",
                        textDecoration: "none",
                      }}
                    >
                      {p.title}
                    </a>
                  </h4>
                  <p
                    style={{
                      margin: "0 0 24px 0",
                      fontSize: 17,
                      lineHeight: 1.65,
                      color: "#3A3935",
                      textWrap: "pretty",
                    }}
                  >
                    {p.desc}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: MONO,
                      fontSize: 12,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                    }}
                  >
                    Case study — coming soon
                  </p>
                </div>
              );

              // Backing offset block: alternates side based on image position
              const backingStyle: React.CSSProperties = p.imageLeft
                ? { top: 16, right: 16, left: -16, bottom: -16 }
                : { top: 16, left: 16, right: -16, bottom: -16 };
              if (p.backing.type === "solid") {
                backingStyle.background = p.backing.color;
              } else {
                backingStyle.backgroundImage =
                  "radial-gradient(circle, rgba(29,27,24,0.4) 1px, transparent 1.3px)";
                backingStyle.backgroundSize = "6px 6px";
              }

              const mediaBlock = (
                <div
                  className="project-media"
                  style={{
                    position: "relative",
                    transition: "transform 0.35s var(--ease-out)",
                  }}
                >
                  <div style={{ position: "absolute", ...backingStyle }} />
                  <div
                    style={{
                      position: "relative",
                      border: "1px solid #1D1B18",
                      background: "#DDD8CB",
                    }}
                  >
                    <img
                      src={p.img}
                      alt={`${p.title} — project screenshot`}
                      loading="lazy"
                      decoding="async"
                      style={{
                        display: "block",
                        width: "100%",
                        height: 400,
                        objectFit: "cover",
                        objectPosition: "center top",
                      }}
                    />
                  </div>
                </div>
              );

              return (
                <article
                  key={p.marker}
                  data-reveal="0"
                  className="work-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: p.imageLeft ? "7fr 5fr" : "5fr 7fr",
                    gap: 64,
                    alignItems: "center",
                  }}
                >
                  {p.imageLeft ? (
                    <>
                      {mediaBlock}
                      {textBlock}
                    </>
                  ) : (
                    <>
                      {textBlock}
                      {mediaBlock}
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ EXPERIENCE ============ */}
      <section
        id="experience"
        style={{ borderBottom: "1px solid #1D1B18", background: "#F0ECE0" }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "88px 48px 96px 48px",
          }}
        >
          <div
            data-reveal="0"
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              borderBottom: "3px solid #1D1B18",
              paddingBottom: 14,
              marginBottom: 8,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: PLAYFAIR,
                fontWeight: 700,
                fontSize: 44,
              }}
            >
              Experience
              <span
                className="static-dot"
                data-dot-marker="10"
                data-dot-size="13"
                data-dot-color="#44637E"
                style={{
                  display: "inline-block",
                  width: 13,
                  height: 13,
                  marginLeft: 7,
                }}
              />
            </h3>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 12,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#5E646A",
              }}
            >
              No. 04 — The record
            </span>
          </div>

          {[
            {
              years: "2025 — Now",
              role: "AI Orchestration Specialist",
              employer: " · Independent",
              line: "Helping businesses turn problems into AI-solvable workflows — scoping the work, orchestrating the right models and automations, and delivering the answer.",
              delay: "80",
            },
            {
              years: "2024 — 2025",
              role: "Listing Optimization Specialist",
              employer: " · Eretailing",
              line: "Optimized Amazon listings — titles, bullets, backend keywords, and images — backed by keyword and competitor research to lift search rankings.",
              delay: "160",
            },
            {
              years: "2022 — 2024",
              role: "Product Researcher · Etsy VA · CSR",
              employer: " · WING Ai",
              line: "Amazon product research, Etsy virtual assistance, and email customer support, plus executive admin across calendar, inbox, files, and travel.",
              delay: "240",
            },
            {
              years: "2021 — 2022",
              role: "Listing Optimization · Research · Admin",
              employer: " · NYK1",
              line: "Managed and optimized Amazon listings and ran keyword and competitor research for a cosmetics brand.",
              delay: "300",
            },
            {
              years: "2020",
              role: "Product Researcher · Supplier Sourcing",
              employer: " · Karen Durett (Online Arbitrage)",
              line: "Online-arbitrage product research and supplier sourcing — compiling and analyzing market, competitor, and consumer data.",
              delay: "360",
            },
          ].map((e) => (
            <div
              key={e.years}
              data-reveal={e.delay}
              className="experience-row"
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr 1fr",
                gap: 32,
                padding: "32px 0",
                borderBottom: "1px solid #1D1B18",
                alignItems: "baseline",
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 13,
                  letterSpacing: "0.12em",
                }}
              >
                {e.years}
              </span>
              <h4
                style={{
                  margin: 0,
                  fontFamily: PLAYFAIR,
                  fontWeight: 700,
                  fontSize: 26,
                }}
              >
                {e.role}
                {e.employer && (
                  <span
                    style={{
                      fontWeight: 500,
                      fontStyle: "italic",
                      color: "#5E646A",
                    }}
                  >
                    {e.employer}
                  </span>
                )}
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: "#3A3935",
                }}
              >
                {e.line}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section
        id="contact"
        style={{
          background: "#22303E",
          color: "#E9E4D7",
          position: "relative",
          overflow: "clip",
        }}
      >
        <span
          data-dot-marker="11"
          data-dot-size="380"
          data-dot-color="#8FA7BC"
          data-dot-opacity="0.24"
          style={{
            position: "absolute",
            top: 70,
            right: 110,
            width: 2,
            height: 2,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 180,
            height: 240,
            backgroundImage:
              "radial-gradient(circle, rgba(233,228,215,0.25) 1px, transparent 1.3px)",
            backgroundSize: "7px 7px",
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: 1320,
            margin: "0 auto",
            padding: "104px 48px 96px 48px",
          }}
        >
          <p
            data-reveal="0"
            style={{
              margin: "0 0 24px 0",
              fontFamily: MONO,
              fontSize: 12,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#8FA7BC",
            }}
          >
            No. 05 — The reply coupon
          </p>
          <h3
            data-reveal="80"
            style={{
              margin: "0 0 48px 0",
              fontFamily: PLAYFAIR,
              fontWeight: 700,
              fontSize: "clamp(40px, 5vw, 68px)",
              lineHeight: 1.08,
              maxWidth: "18ch",
              textWrap: "pretty",
            }}
          >
            Have a problem AI should already be solving?
          </h3>
          <a
            data-reveal="160"
            href="mailto:Dennis.damalerio05@gmail.com"
            className="contact-email"
            style={{
              display: "inline-block",
              fontFamily: MONO,
              fontSize: "clamp(16px, 2.2vw, 26px)",
              letterSpacing: "0.06em",
              color: "#E9E4D7",
              textDecoration: "underline",
              textUnderlineOffset: 8,
              textDecorationThickness: 2,
              textDecorationColor: "#8FA7BC",
            }}
          >
            Dennis.damalerio05@gmail.com
          </a>
          <div
            data-reveal="240"
            style={{
              marginTop: 56,
              display: "flex",
              gap: 36,
              fontFamily: MONO,
              fontSize: 12,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            {[
              {
                label: "LinkedIn ↗",
                href: "https://www.linkedin.com/in/dennis-damalerio-719710244/",
              },
              { label: "X / Twitter ↗", href: "#contact" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="social-link"
                style={{
                  color: "#E9E4D7",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(233,228,215,0.4)",
                  paddingBottom: 4,
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "relative",
            borderTop: "1px solid rgba(233,228,215,0.25)",
          }}
        >
          <div
            className="footer-bar"
            style={{
              maxWidth: 1320,
              margin: "0 auto",
              padding: "18px 48px",
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "rgba(233,228,215,0.7)",
            }}
          >
            <span>© 2026 Dennis Damalerio</span>
            <span>Vol. 01 — Printed on digital paper</span>
          </div>
        </div>
      </section>
    </div>
  );
}
