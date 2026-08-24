import { expertiseCards } from "../../data/expertiseData";

const icons = {
  cloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1.27c.34-.6.99-1 1.73-1a2 2 0 1 1 0 4c-.74 0-1.39-.4-1.73-1H21a7 7 0 0 1-7 7v1.27c.6.34 1 .99 1 1.73a2 2 0 1 1-4 0c0-.74.4-1.39 1-1.73V23a7 7 0 0 1-7-7H3.73c-.34.6-.99 1-1.73 1a2 2 0 1 1 0-4c.74 0 1.39.4 1.73 1H5a7 7 0 0 1 7-7V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" />
    </svg>
  ),
  distributed: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <circle cx="4" cy="4" r="2" />
      <circle cx="20" cy="4" r="2" />
      <circle cx="4" cy="20" r="2" />
      <circle cx="20" cy="20" r="2" />
      <line x1="6" y1="6" x2="9.5" y2="9.5" />
      <line x1="14.5" y1="9.5" x2="18" y2="6" />
      <line x1="6" y1="18" x2="9.5" y2="14.5" />
      <line x1="14.5" y1="14.5" x2="18" y2="18" />
    </svg>
  ),
  ui: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  ),
};

const Expertise = () => (
  <section className="expertise" id="expertise">
    <div className="page-container">
      <p className="eyebrow">Deep Stack</p>
      <h2>Where breadth meets battle-tested depth</h2>
      <p className="expertise-intro">
        A decade-plus of building across the full stack — from low-level systems
        to user-facing product — with the scars to prove it.
      </p>
      <div className="expertise-grid">
        {expertiseCards.map((card, i) => (
          <div key={i} className="expertise-card">
            <div className="expertise-icon">{icons[card.icon]}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <div className="expertise-tags">
              {card.tags.map((tag, j) => (
                <span key={j} className="expertise-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Expertise;
