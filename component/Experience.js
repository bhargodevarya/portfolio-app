import React, { useState } from "react";
import PortFolioModal from "./PortFolioModal";

const Experience = ({ portfolioData }) => {
  const [modalIndex, setModalIndex] = useState(null);

  const openModal = (index) => setModalIndex(index);
  const closeModal = () => setModalIndex(null);

  if (!portfolioData || portfolioData.length === 0) {
    return null;
  }

  // Show most recent first
  const items = [...portfolioData].reverse();

  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <div className="section-header">
          <p className="section-label">Career</p>
          <h2 className="section-title">Work Experience</h2>
          <hr className="section-divider" />
        </div>

        <div className="timeline">
          {items.map((item, index) => {
            const duration = `${item.from} - ${item.to}`;
            return (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot" />
                <div className="timeline-card">
                  <div className="timeline-header">
                    <h3 className="timeline-role">{item.designation}</h3>
                    <span className="timeline-period">{duration}</span>
                  </div>
                  <p className="timeline-company">{item.organization}</p>
                  <div className="timeline-location">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {item.location}
                  </div>
                  <p className="timeline-desc">{item.shortDesc}</p>
                  <button
                    className="timeline-expand"
                    onClick={() => openModal(index)}
                  >
                    Read more &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {modalIndex !== null && (
          <PortFolioModal
            show={true}
            handleClick={closeModal}
            designation={items[modalIndex].designation}
            org={items[modalIndex].organization}
            longDesc={items[modalIndex].longDesc}
          />
        )}
      </div>
    </section>
  );
};

export default Experience;
