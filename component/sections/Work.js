import { portfolios } from "../../data/portfolioData";

const Work = () => {
  const entries = [...portfolios.portfolio].reverse();

  return (
    <section className="work" id="work">
      <div className="page-container">
        <p className="eyebrow">Career Arc</p>
        <h2>Roles that shaped the thinking</h2>
        <div className="timeline" style={{ marginTop: "3rem" }}>
          {entries.map((entry, i) => (
            <div key={i} className="timeline-entry">
              <div className="timeline-dot" />
              <div className="timeline-meta">
                <span className="timeline-period">
                  {entry.from} &ndash; {entry.to}
                </span>
                <span className="timeline-role">{entry.organization}</span>
              </div>
              <h3>{entry.designation}</h3>
              <p>{entry.shortDesc}</p>
              {entry.tags && (
                <div className="timeline-tags">
                  {entry.tags.map((tag, j) => (
                    <span key={j} className="timeline-tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
