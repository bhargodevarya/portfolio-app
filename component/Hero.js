import React from "react";
import TypedComponent from "./TypedComponent";

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-content">
        <p className="hero-greeting">Hello, I&apos;m</p>
        <h1 className="hero-name">Bhargodev Arya</h1>
        <div className="hero-typed-wrapper">
          <TypedComponent strings="Full Stack Engineer,Cloud Solutions Architect,Technical Lead,Engineering Manager" />
        </div>
        <p className="hero-description">
          Experienced software engineer with a passion for building scalable
          distributed systems, cloud-native architectures, and leading
          high-performing engineering teams.
        </p>
        <div className="hero-cta-group">
          <a href="#contact" className="btn-gradient">
            Let's Connect
          </a>
          <a href="#experience" className="btn-outline">
            View Experience
          </a>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
