import React, { useState } from "react";
import axios from "axios";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Hero from "../component/Hero";
import PortFolioModal from "../component/PortFolioModal";
import Techcard from "../component/cards/Techcard";
import { portfolios } from "../data/portfolioData";

const Home = ({ portfolio }) => {
  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState({
    shortDesc: "",
    longDesc: "",
    org: "",
    designation: "",
  });

  const handleDetailsClick = (designation, longDesc, shortDesc, org) => {
    setSelected({ designation, longDesc, shortDesc, org });
    setShow(true);
  };

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Portfolio / Experience */}
      <section className="section-dark" id="portfolio">
        <Container>
          <p className="section-label">Impact</p>
          <h2 className="section-title">Work Experience</h2>
          <Row xs={1} md={2} lg={3} className="g-4">
            {portfolio.map((p, index) => (
              <Col key={index}>
                <div className="portfolio-card">
                  <div className="portfolio-card-title">{p.designation}</div>
                  <div className="portfolio-card-org">{p.organization}</div>
                  <div className="portfolio-card-meta">
                    {p.location} &middot; {p.from} &ndash; {p.to}
                  </div>
                  <div className="portfolio-card-desc">{p.shortDesc}</div>
                  <button
                    className="portfolio-card-link"
                    onClick={() =>
                      handleDetailsClick(
                        p.designation,
                        p.longDesc,
                        p.shortDesc,
                        p.organization
                      )
                    }
                  >
                    Read more &rarr;
                  </button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* About / Skills */}
      <section className="section-dark" id="about">
        <Container>
          <p className="section-label">Expertise</p>
          <h2 className="section-title">What I Do</h2>
          <Row xs={1} md={2} lg={4} className="g-4">
            <Col>
              <Techcard
                title="Backend"
                shortDesc="Scalable and resilient solutions — APIs, microservices, Java, Spring Boot, Node.js"
                image="/undraw_server_cluster_jwwq.png"
              />
            </Col>
            <Col>
              <Techcard
                title="Cloud"
                shortDesc="AWS solutions, serverless architectures, containerization and orchestration"
                image="/undraw_going_up_ttm5.png"
              />
            </Col>
            <Col>
              <Techcard
                title="Frontend"
                shortDesc="React, Next.js, responsive UIs tailored for immersive user experiences"
                image="/undraw_experience_design_eq3j.png"
              />
            </Col>
            <Col>
              <Techcard
                title="DevOps"
                shortDesc="CI/CD pipelines, infrastructure as code, container orchestration at scale"
                image="/undraw_version_control_9bpv.png"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact */}
      <ContactSection />

      {/* Modal */}
      <PortFolioModal
        show={show}
        handleClick={() => setShow(false)}
        shortDesc={selected.shortDesc}
        longDesc={selected.longDesc}
        org={selected.org}
        designation={selected.designation}
      />
    </>
  );
};

function ContactSection() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    axios
      .post(
        "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/contact",
        { name, subject, message }
      )
      .then(() => {
        alert("Thanks! I'll get back to you soon.");
        setName("");
        setSubject("");
        setMessage("");
      })
      .catch((err) => console.error("Contact error:", err))
      .finally(() => setSending(false));
  };

  return (
    <section className="contact-section" id="contact">
      <Container>
        <p className="section-label">Get in Touch</p>
        <h2 className="section-title">Let&apos;s Work Together</h2>
        <Row>
          <Col md={8} lg={6}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="How should I address you"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="What is this about?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows={5}
                  placeholder="Tell me more..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="contact-submit-btn" disabled={sending}>
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export async function getStaticProps() {
  try {
    const response = await axios.get(
      "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/portfolio"
    );
    const parsedRes = JSON.parse(response.data.body);
    return { props: parsedRes, revalidate: 3600 };
  } catch {
    return { props: portfolios, revalidate: 3600 };
  }
}

export default Home;
