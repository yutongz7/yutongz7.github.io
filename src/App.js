import React, { useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  NavLink,
} from "react-router-dom";
import "./App.css";
import profilePhoto from "./images/profile.jpg";
import Research from "./pages/Research";
import Updates from "./components/Updates";
import {
  PiHandWavingBold,
  PiMagnifyingGlassBold,
  PiSparkleBold,
  PiMapPinBold,
  PiEnvelopeSimpleBold,
  PiXLogoBold,
  PiButterflyBold,
  PiGraduationCapBold,
  PiGithubLogoBold,
  PiLinkedinLogoBold,
} from "react-icons/pi";

// The visitor tracker has to load on every visit to count it, so it stays
// mounted but off-screen. Open the site with ?showmap to see the map.
function VisitorsMap() {
  const showMap = new URLSearchParams(window.location.search).has("showmap");
  const containerRef = useRef(null);
  const innerRef = useRef(null);
  const resizeObserverRef = useRef(null);
  const mutationObserverRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const s = document.createElement("script");
    s.type = "text/javascript";
    s.id = "mapmyvisitors";
    s.async = true;
    s.src =
      "https://mapmyvisitors.com/map.js?cl=d8d0bb&w=a&t=n&d=_u7xnM3BAbJNl9U6NQTSTOlq_BqOnm4XdFXwhGijbQo&co=ffffff&cmn=d1ae8b&cmo=4a4e69&ct=654a4a";

    container.appendChild(s);

    const findInner = () => {
      const inner =
        container.firstElementChild ||
        container.querySelector("iframe, div, canvas, img");
      if (!inner) return null;

      inner.style.transformOrigin = "top left";
      inner.style.position = "absolute";
      inner.style.left = "0";
      inner.style.top = "0";
      return inner;
    };

    const rescale = () => {
      const inner = innerRef.current || findInner();
      if (!inner || !container) return;

      const cw = container.clientWidth || 1;

      const rawW =
        parseInt(inner.style.width, 10) ||
        0 ||
        Math.round(inner.getBoundingClientRect().width) ||
        800;
      const rawH =
        parseInt(inner.style.height, 10) ||
        0 ||
        Math.round(inner.getBoundingClientRect().height) ||
        500;

      if (rawW === 0 || rawH === 0) {
        requestAnimationFrame(rescale);
        return;
      }

      const scale = Math.min(1, cw / rawW);

      // Apply scale to the inner widget
      inner.style.transform = `scale(${scale})`;

      container.style.height = `${Math.round(rawH * scale)}px`;
    };

    mutationObserverRef.current = new MutationObserver(() => {
      const inner = findInner();
      if (inner) innerRef.current = inner;

      requestAnimationFrame(rescale);
    });
    mutationObserverRef.current.observe(container, {
      childList: true,
      subtree: true,
    });

    resizeObserverRef.current = new ResizeObserver(() => rescale());
    resizeObserverRef.current.observe(container);

    window.addEventListener("resize", rescale);
    window.addEventListener("orientationchange", rescale);

    s.onload = () => requestAnimationFrame(rescale);

    requestAnimationFrame(rescale);

    return () => {
      if (mutationObserverRef.current) {
        mutationObserverRef.current.disconnect();
        mutationObserverRef.current = null;
      }
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
      window.removeEventListener("resize", rescale);
      window.removeEventListener("orientationchange", rescale);

      if (containerRef.current) containerRef.current.innerHTML = "";
      const existing = document.getElementById("mapmyvisitors");
      if (existing && existing.parentNode)
        existing.parentNode.removeChild(existing);
    };
  }, []);

  return (
    <div
      className={showMap ? "card" : "visitors-map-hidden"}
      aria-label="Visitors map"
      aria-hidden={!showMap}
      inert={!showMap}
    >
      <div ref={containerRef} className="visitors-map" />
    </div>
  );
}

function App() {
  return (
    <Router>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="App">
        {/* Header */}
        <header className="header" role="banner">
          <div className="header-inner">
            <nav className="nav" aria-label="Main">
              <ul>
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      isActive ? "active-link" : "inactive-link"
                    }
                    end
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/research"
                    className={({ isActive }) =>
                      isActive ? "active-link" : "inactive-link"
                    }
                  >
                    Research
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Layout */}
        <main id="main" className="container" role="main">
          {/* Sidebar */}
          <aside className="sidebar" aria-label="Author summary and contacts">
            <div className="profile-frame">
              <div className="profile-circle">
                <img
                  src={profilePhoto}
                  alt="Yutong Zhang"
                  className="profile-pic profile-photo"
                />
              </div>
            </div>
            <h1 className="name">Yutong Zhang</h1>

            <ul className="info-list" aria-label="Contact information">
              <li>
                <span className="info" role="text">
                  <PiMapPinBold aria-hidden="true" />
                  <span>Palo Alto, CA</span>
                </span>
              </li>
              <li>
                <a
                  className="info"
                  href="mailto:yutongz7@stanford.edu"
                  aria-label="Email Yutong Zhang"
                  title="Email"
                >
                  <PiEnvelopeSimpleBold />
                  <span>yutongz7@stanford.edu</span>
                </a>
              </li>
            </ul>

            <div className="link-list" aria-label="Social profiles">
              <a
                className="info"
                href="https://x.com/zhangyt0704"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                title="Twitter / X"
              >
                <PiXLogoBold />
                <span>Twitter</span>
              </a>

              <a
                className="info"
                href="https://bsky.app/profile/yutongzhang.bsky.social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bluesky"
                title="Bluesky"
              >
                <PiButterflyBold />
                <span>Bluesky</span>
              </a>

              <a
                className="info"
                href="https://scholar.google.com/citations?user=z-icHtMAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Scholar"
                title="Google Scholar"
              >
                <PiGraduationCapBold />
                <span>Google Scholar</span>
              </a>

              <a
                className="info"
                href="https://github.com/yutongz7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <PiGithubLogoBold />
                <span>GitHub</span>
              </a>

              <a
                className="info"
                href="https://www.linkedin.com/in/yutong-zhang74/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <PiLinkedinLogoBold />
                <span>LinkedIn</span>
              </a>
            </div>
          </aside>
          <div className="mini-profile" aria-label="Compact author info">
            <div className="profile-circle mini-profile-pic">
              <img
                src={profilePhoto}
                alt="Yutong Zhang"
                className="profile-pic profile-photo"
              />
            </div>
            <div className="mini-profile-text">
              <div className="mini-name">Yutong Zhang</div>
              <a
                className="mini-email"
                href="mailto:yutongz7@stanford.edu"
                aria-label="Email Yutong Zhang"
                title="Email"
              >
                yutongz7@stanford.edu
              </a>
            </div>
          </div>

          {/* Routes */}
          <Routes>
            <Route
              path="/"
              element={
                <section className="main-content">
                  <div className="card">
                    <h2>
                      <PiHandWavingBold className="icon" aria-hidden="true" />{" "}
                      Hello there!
                    </h2>
                    <p>
                      I'm a{" "}
                      <span className="marker">
                        first-year Ph.D. student in Computer Science at Stanford
                        University
                      </span>
                      , where I also received my M.S. in Computer Science with
                      Distinction in Research, working with Professors{" "}
                      <a
                        href="https://hci.stanford.edu/msb/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Michael Bernstein
                      </a>
                      ,{" "}
                      <a
                        href="https://cs.stanford.edu/~diyiy/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Diyi Yang
                      </a>
                      , and{" "}
                      <a
                        href="https://comm.stanford.edu/people/jeffrey-hancock/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Jeff Hancock
                      </a>
                      . Previously, I earned my B.S. in Computer Science from
                      the University of Illinois Urbana-Champaign (Go Illini!),
                      where I was fortunate to work with Professors{" "}
                      <a
                        href="https://cs.illinois.edu/about/people/faculty/kkarahal"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Karrie Karahalios
                      </a>{" "}
                      and{" "}
                      <a
                        href="https://cs.illinois.edu/about/people/faculty/hs1"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hari Sundaram
                      </a>
                      .
                    </p>
                  </div>

                  <div className="card">
                    <h2>
                      <PiMagnifyingGlassBold
                        className="icon"
                        aria-hidden="true"
                      />{" "}
                      Research Interests
                    </h2>
                    <p>
                      My research interests fall broadly within{" "}
                      <span className="marker">
                        human-computer interaction (HCI)
                      </span>{" "}
                      and <span className="marker">social computing</span>. I study
                      how digital technologies shape people's social
                      relationships and psychological well-being, with the goal
                      of designing systems that promote healthier, more
                      meaningful, and more responsible online experiences.
                    </p>
                  </div>

                  <Updates
                    icon={<PiSparkleBold className="icon" aria-hidden="true" />}
                  />

                  <VisitorsMap />
                </section>
              }
            />
            <Route path="/research" element={<Research />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer" role="contentinfo">
          <p className="footer-text">
            © {new Date().getFullYear()} Yutong Zhang{" "}
            <span className="divider">·</span> Last Updated: Dec 2026
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
