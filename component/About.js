import React, { useEffect, useRef } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const skills = [
  {
    title: "Backend",
    description:
      "Designing and building high-throughput APIs, microservices, and distributed systems using Java, Spring Boot, and Node.js.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <circle cx="6" cy="6" r="1" />
        <circle cx="6" cy="18" r="1" />
      </svg>
    ),
  },
  {
    title: "Cloud",
    description:
      "Architecting cloud-native solutions on AWS with expertise in serverless computing, containerization, and infrastructure automation.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
  {
    title: "Frontend",
    description:
      "Building responsive, accessible, and performant user interfaces with React, Next.js, and modern component architectures.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    title: "DevOps",
    description:
      "Implementing CI/CD pipelines, infrastructure as code, and container orchestration to enable rapid and reliable software delivery.",
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
      </svg>
    ),
  },
];

const About = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section">
      <div className="section-inner">
        <div className="section-header">
          <p className="section-label">About Me</p>
          <h2 className="section-title">What I Do</h2>
          <hr className="section-divider" />
        </div>

        <p className="about-bio">
          With over a decade of experience in software engineering, I specialize
          in designing and delivering enterprise-grade solutions. From
          architecting distributed systems to leading cross-functional teams, I
          bring a holistic approach to solving complex technical challenges.
        </p>

        <Row>
          {skills.map((skill, index) => (
            <Col md={6} lg={3} key={skill.title} className="mb-4">
              <div
                className="glass-card reveal"
                ref={(el) => (cardsRef.current[index] = el)}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};

export default About;
