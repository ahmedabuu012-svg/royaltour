import { useCallback, useEffect, useId, useState } from "react";
import { featureVideo, galleries, parks, site, sponsor } from "./content";

const heroImage =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80";

export default function App() {
  const navId = useId();
  const [navOpen, setNavOpen] = useState(false);

  const closeNav = useCallback(() => setNavOpen(false), []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setNavOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="sponsor-strip" role="note" aria-label="Sponsor">
        <div className="sponsor-strip-inner">
          <p style={{ margin: 0 }}>
            <strong>{sponsor.company}</strong>
            <span style={{ marginLeft: "0.5rem" }}>
              — official sponsor of the {site.project}
            </span>
          </p>
          <p style={{ margin: 0 }}>
            <span>Managing Director: </span>
            <strong style={{ color: "var(--text)" }}>{sponsor.managingDirector}</strong>
          </p>
        </div>
      </div>

      <header className="site-header" id="top">
        <div className="header-inner">
          <a className="logo" href="#top">
            {site.brand}
            <span>{site.tagline}</span>
          </a>
          <button
            type="button"
            className={`nav-toggle${navOpen ? " is-open" : ""}`}
            aria-expanded={navOpen}
            aria-controls={navId}
            aria-label={navOpen ? "Close menu" : "Open menu"}
            onClick={() => setNavOpen((o) => !o)}
          >
            <span className="nav-toggle-bar" aria-hidden />
            <span className="nav-toggle-bar" aria-hidden />
          </button>
          <nav
            className={`site-nav${navOpen ? " is-open" : ""}`}
            id={navId}
            aria-label="Primary"
          >
            <ul>
              <li>
                <a href="#parks" onClick={closeNav}>
                  National parks
                </a>
              </li>
              <li>
                <a href="#galleries" onClick={closeNav}>
                  Wildlife &amp; visitors
                </a>
              </li>
              <li>
                <a href="#film" onClick={closeNav}>
                  Film reel
                </a>
              </li>
              <li>
                <a href="#sponsor" className="nav-cta" onClick={closeNav}>
                  Sponsor
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden />
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">
                {site.brand} · Tanzania · UNESCO-class nature
              </p>
              <h1 id="hero-title">National parks alive with wildlife and visitors</h1>
              <p className="lead">
                From the Serengeti migration to Rift lakes rich in birds and fish, Tanzania’s
                protected areas blend <strong>documentary realism</strong> with the{" "}
                <strong>imaginative pull</strong> of open horizons — a story told in photographs,
                safaris, and moving pictures.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#galleries">
                  Explore galleries
                </a>
                <a className="btn btn-ghost" href="#film">
                  Watch the reel
                </a>
              </div>
            </div>
            <figure className="hero-visual">
              <img
                src={heroImage}
                width={1600}
                height={1200}
                alt="Golden savannah at sunrise with scattered acacia trees"
                fetchPriority="high"
              />
              <figcaption>Serengeti mood — light, dust, and distance</figcaption>
            </figure>
          </div>
        </section>

        <section className="section section-alt" id="parks" aria-labelledby="parks-title">
          <div className="container">
            <h2 className="section-title" id="parks-title">
              Iconic national parks &amp; conservation jewels
            </h2>
            <p className="section-intro">
              Tanzania hosts some of Africa’s most celebrated landscapes. These summaries are a
              starting map — pair them with your own itineraries, lodge partners, and conservation
              updates.
            </p>
            <div className="park-grid">
              {parks.map((p) => (
                <article key={p.name} className="park-card">
                  <p className="park-region">{p.region}</p>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="galleries" aria-labelledby="galleries-title">
          <div className="container">
            <h2 className="section-title" id="galleries-title">
              Galleries: tourists, megafauna, birds, and aquatic life
            </h2>
            <p className="section-intro">
              Curated stock photography illustrates the diversity visitors hope to see — lions,
              apes, giraffes, wildebeest, buffalo, rich birdlife, and the rivers and lakes that
              anchor aquatic ecosystems. Swap in your own shoots for a bespoke campaign.
            </p>
            {galleries.map((g) => (
              <article key={g.id} className="gallery-block" id={g.id}>
                <h3>{g.title}</h3>
                <p>{g.blurb}</p>
                <div className="photo-mosaic">
                  {g.images.map((im, idx) => (
                    <div key={`${g.id}-${idx}`} className="photo-tile">
                      <img src={im.src} alt={im.alt} width={800} height={600} loading="lazy" />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="film" aria-labelledby="film-title">
          <div className="container">
            <h2 className="section-title" id="film-title">
              {featureVideo.title}
            </h2>
            <p className="section-intro">{featureVideo.description}</p>
            <div className="video-section">
              <div className="video-copy">
                <h3>Reality, rhythm, and imagination</h3>
                <p>
                  The clip beside this note is a stand-in for a sponsor-branded director’s cut:
                  steady wide shots for truth on the ground, slow motion and colour grade for
                  emotional lift, and sound design that respects the wild. When your team is ready,
                  replace the sources in <code>src/content.ts</code> with licensed footage.
                </p>
                <div className="sponsor-panel" id="sponsor">
                  <h4>{sponsor.company}</h4>
                  <p>
                    <strong style={{ color: "var(--text)" }}>Managing Director:</strong>{" "}
                    {sponsor.managingDirector}
                  </p>
                  <p>
                    <strong style={{ color: "var(--text)" }}>Technical delivery:</strong>{" "}
                    {sponsor.technicalTeam}
                  </p>
                  <p>{sponsor.tagline}</p>
                </div>
              </div>
              <div>
                <div className="video-shell">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={featureVideo.poster}
                  >
                    <source src={featureVideo.mp4Hd} type="video/mp4" />
                    <source src={featureVideo.mp4Sd} type="video/mp4" />
                    Your browser does not support embedded video.
                  </video>
                </div>
                <p className="video-credit">
                  {featureVideo.creditLabel}:{" "}
                  <a href={featureVideo.creditUrl} target="_blank" rel="noreferrer">
                    view source on Pexels
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="footer-brand">{sponsor.company}</p>
            <p className="footer-note">
              Electrical contractors (limited company) and ICT integrator — supporting the{" "}
              {site.project}, a digital showcase of Tanzania’s national parks.
            </p>
            <p className="media-credit">
              Photography via Unsplash (demo URLs). Video sample via Pexels. Replace with licensed
              media before commercial publication.
            </p>
          </div>
          <div>
            <p className="footer-meta">
              <strong style={{ color: "var(--text)" }}>Managing Director:</strong>{" "}
              {sponsor.managingDirector}
            </p>
            <p className="footer-meta" style={{ marginTop: "0.5rem" }}>
              © {year} {sponsor.company}. All rights reserved.
            </p>
            <p className="footer-meta" style={{ marginTop: "0.75rem" }}>
              <a href="#top">Back to top</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
