const features = [
  {
    title: "Plain sections",
    text: "The header, hero, feature cards, and footer are separate, so one requested edit can stay in one place.",
  },
  {
    title: "Visible copy",
    text: "Headings and buttons are written in the page, which makes a text change easy to find and review.",
  },
  {
    title: "Small surface",
    text: "There is no account system or server. The site is a frontend the manager can clone and modify.",
  },
];

export default function App() {
  return (
    <div className="page">
      <header className="site-header">
        <a className="brand" href="#top">
          Lumen
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#top">Home</a>
          <a href="#features">Highlights</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <p className="eyebrow">Frontend demonstration</p>
          <h1 className="hero-heading">A simple page ready for your next change</h1>
          <p className="hero-description">
            Lumen is a small website used to try a natural-language edit. The hero is the only part this first task should touch.
          </p>
          <a className="hero-cta" href="#features">
            Learn more
          </a>
        </section>

        <section className="features" id="features" aria-labelledby="features-heading">
          <h2 id="features-heading">What stays in place</h2>
          <div className="card-grid">
            {features.map((feature) => (
              <article className="card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About this site</h2>
          <p>
            Lumen runs entirely in the browser. Use it as the repository target for the AIDLC manager, then review the feature branch before anything is published.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>Lumen · a frontend demonstration site</p>
      </footer>
    </div>
  );
}
