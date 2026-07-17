import { WindowsGlyph, LinuxGlyph, AndroidGlyph } from "./PlatformIcons";
import { ShieldIcon, BoltIcon, SlidersIcon, RefreshIcon, LockIcon, GaugeIcon } from "./IconSet";
import "./App.css";

// __INSTALLER_SIZE__ is injected at build time by reading a local file in
// public/, if one exists there (see vite.config.js). Since the installer
// is hosted externally (too large for git/Vercel), there's nothing local
// to measure, so `size` below is set by hand instead. If you ever switch
// back to hosting the file in public/, this will pick it up automatically.
const measuredSize = typeof __INSTALLER_SIZE__ !== "undefined" ? __INSTALLER_SIZE__ : null;

const RELEASE = {
  version: "1.0.0",
  size: "106.5 MB",
  updated: "July 2026",
  requires: "Windows 10 / 11, 64-bit",
  // Hosted on GitHub Releases since the installer is too large for a
  // Vercel deployment or a git commit. Update this after each release.
  file: "https://github.com/julhariemaddin/aseado-download-page/releases/download/v1.0.0/ASEADO_1.0.0_x64-setup.exe",
};

const PLATFORMS = [
  {
    id: "windows",
    label: "Windows",
    note: "10 & 11, 64-bit",
    Icon: WindowsGlyph,
    status: "available",
  },
  {
    id: "linux",
    label: "Linux",
    note: "In development",
    Icon: LinuxGlyph,
    status: "soon",
  },
  {
    id: "android",
    label: "Android",
    note: "In development",
    Icon: AndroidGlyph,
    status: "soon",
  },
];

const FEATURES = [
  {
    Icon: GaugeIcon,
    title: "Quick check-ins",
    body: "Scan or search an attendee and mark them present in a couple of taps, built for the pace of a live event.",
  },
  {
    Icon: SlidersIcon,
    title: "Simple to run",
    body: "Install, open, done. Sensible defaults mean there is nothing to configure before you start.",
  },
  {
    Icon: LockIcon,
    title: "No extra clutter",
    body: "The installer adds Aseado itself, nothing else. No bundled toolbars or third-party offers.",
  },
  {
    Icon: RefreshIcon,
    title: "Actively improving",
    body: "This beta is still being tested. Feedback from SSG officers using it shapes what changes next.",
  },
];

const TRUST = [
  {
    Icon: ShieldIcon,
    title: "Officer feedback welcomed",
    body: "Found something broken or confusing? Reports from officers using Aseado shape the next release.",
  },
  {
    Icon: BoltIcon,
    title: "Beta, openly labeled",
    body: "This is version 1.0.0 beta. Known issues and testing status are tracked with each release.",
  },
  {
    Icon: RefreshIcon,
    title: "Quick to install",
    body: "A small download and a setup flow with no unnecessary steps, done in under a minute.",
  },
];

const FAQ = [
  {
    q: "Who is Aseado for?",
    a: "SSG officers at JRMSU Siocon Campus, for checking attendance at campus events.",
  },
  {
    q: "Is this ready for regular use?",
    a: "It is a beta. Core check-in works, but it is still being tested, so expect updates and occasional rough edges.",
  },
  {
    q: "When are Linux and Android coming?",
    a: "Both are in active development. This page will switch on the moment each build is ready and published.",
  },
  {
    q: "Where do I report a bug or give feedback?",
    a: "Reach out to the SSG officer or team coordinating the Aseado rollout on your campus.",
  },
];

function App() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <div className="brand">
            <img src="/logo.png" alt="Aseado" className="brand-mark" />
            <span className="brand-name">Aseado</span>
          </div>
          <nav className="header-nav">
            <a href="#platforms">Platforms</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Version {RELEASE.version} &middot; Beta &middot; Windows build</p>
              <h1>
                Aseado, event
                <br />
                attendance made easy.
              </h1>
              <p className="hero-lede">
                Built for JRMSU Siocon Campus SSG officers to check in
                attendees quickly during campus events. This is a beta
                release, still being tested before a wider rollout.
              </p>

              <div className="hero-actions">
                <a href={RELEASE.file} download className="btn-primary">
                  <WindowsGlyph className="btn-icon" />
                  <span>
                    Download for Windows
                    <em>{RELEASE.size} &middot; v{RELEASE.version}</em>
                  </span>
                </a>
                <a href="#platforms" className="btn-secondary">
                  See all platforms
                </a>
              </div>

              <p className="hero-fineprint">
                Beta release. Works on Windows 10 and 11, 64-bit systems.
              </p>
            </div>

            <div className="release-card" id="details">
              <div className="release-card-head">
                <span className="status-dot" />
                <span>Latest release</span>
              </div>
              <dl className="release-specs">
                <div>
                  <dt>Version</dt>
                  <dd>{RELEASE.version}</dd>
                </div>
                <div>
                  <dt>Published</dt>
                  <dd>{RELEASE.updated}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>{RELEASE.size}</dd>
                </div>
                <div>
                  <dt>Requires</dt>
                  <dd>{RELEASE.requires}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="wrap">
            <div className="section-head">
              <h2>Built for event day.</h2>
              <p>Aseado handles attendance checking so officers can focus on running the event.</p>
            </div>
            <div className="feature-grid">
              {FEATURES.map(({ Icon, title, body }) => (
                <div key={title} className="feature-card">
                  <div className="feature-icon-wrap">
                    <Icon className="feature-icon" />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="platforms" id="platforms">
          <div className="wrap">
            <div className="section-head">
              <h2>One app, every device.</h2>
              <p>Windows is ready today. Linux and Android are in active development.</p>
            </div>

            <div className="platform-grid">
              {PLATFORMS.map(({ id, label, note, Icon, status }) => (
                <div key={id} className={`platform-card ${status}`}>
                  <Icon className="platform-icon" />
                  <div className="platform-text">
                    <span className="platform-label">{label}</span>
                    <span className="platform-note">{note}</span>
                  </div>
                  {status === "available" ? (
                    <a href={RELEASE.file} download className="platform-cta">
                      Download
                    </a>
                  ) : (
                    <span className="platform-cta soon-badge">Coming soon</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="trust">
          <div className="wrap trust-inner">
            {TRUST.map(({ Icon, title, body }) => (
              <div key={title} className="trust-item">
                <div className="trust-icon-wrap">
                  <Icon className="trust-icon" />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="wrap">
            <div className="section-head">
              <h2>Common questions.</h2>
            </div>
            <div className="faq-list">
              {FAQ.map(({ q, a }) => (
                <details key={q} className="faq-item">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-top">
            <div className="brand brand-footer">
              <img src="/logo.png" alt="Aseado" className="brand-mark" />
              <span className="brand-name">Aseado</span>
            </div>
            <p className="footer-tagline">Fast, simple &amp; secure.</p>
          </div>
          <nav className="footer-links">
            <a href="#platforms">Platforms</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
            <a href="#details">Release notes</a>
          </nav>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Aseado. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
