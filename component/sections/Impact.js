import { proficiencyBars, caseStudies } from "../../data/impactData";

const Impact = () => (
  <section className="impact" id="impact">
    <div className="page-container">
      <div className="impact-grid">
        <div className="impact-left">
          <p className="eyebrow">Results</p>
          <h2>Impact that moved the needle</h2>
          <p className="impact-intro">
            Outcomes from engagements where architecture decisions translated
            directly into business results.
          </p>
          <div>
            {proficiencyBars.map((bar, i) => (
              <div key={i} className="proficiency-bar">
                {/* PLACEHOLDER: replace with real figure */}
                <div className="proficiency-header">
                  <span>{bar.label}</span>
                  <span>{bar.percent}%</span>
                </div>
                <div className="proficiency-track">
                  <div
                    className="proficiency-fill"
                    style={{ width: `${bar.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          {caseStudies.map((cs, i) => (
            <div key={i} className="case-study-card">
              {/* PLACEHOLDER: replace with real figure */}
              <div className="case-study-meta">
                {cs.company} / {cs.year}
              </div>
              <h3>{cs.headline}</h3>
              <p>{cs.description}</p>
              <div className="case-study-stat">
                {/* PLACEHOLDER: replace with real figure */}
                <span className="case-study-stat-number">{cs.statNumber}</span>
                <span className="case-study-stat-label">{cs.statLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Impact;
