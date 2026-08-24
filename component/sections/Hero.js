const stats = [
  { number: "20+", label: "Years Shipping" },
  { number: "8", label: "Orgs Built" },
  { number: "200+", label: "Engineers Led" },
];

const Hero = () => (
  <section className="hero" id="about">
    <div className="page-container">
      <div className="hero-grid">
        <div className="fade-in">
          <p className="eyebrow">Engineering Leader</p>
          <h1 className="hero-headline">
            Building systems that{" "}
            <span className="hero-accent">outlast the moment</span>
          </h1>
          <p className="hero-sub">
            Platforms, agentic AI systems, and distributed infrastructure that
            scales from concept to production. I build by doing &mdash; and grow
            by leading.
          </p>
          <div className="hero-ctas">
            <a href="#impact" className="btn-primary">See the impact</a>
            <a href="#work" className="btn-ghost">Explore the work</a>
          </div>
          <div className="hero-stats fade-in-d2">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="hero-stat-number">{s.number}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-photo-wrap fade-in-d1">
          <img
            src="/github_profile.png"
            alt="Bhargodev Arya"
            className="hero-photo"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
