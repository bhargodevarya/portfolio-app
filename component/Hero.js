import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import StatsBar from "./StatsBar";

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <Container>
        <Row className="align-items-center">
          <Col lg={7} className="fade-in-up">
            <p className="hero-eyebrow">Engineering Leader</p>
            <h1 className="hero-headline">Building systems that</h1>
            <p className="hero-decorative">outlast the moment</p>
            <p className="hero-body">
              Platforms, agentic AI systems, and distributed infrastructure that
              scales from concept to production. I build by doing — and grow by
              leading.
            </p>
            <div className="fade-in-up-delay-1">
              <a href="#portfolio" className="hero-cta-primary">
                See the impact
              </a>
              <a href="#about" className="hero-cta-secondary">
                Explore the work
              </a>
            </div>
          </Col>
          <Col lg={5} className="d-flex justify-content-center justify-content-lg-end fade-in-up-delay-2">
            <img
              src="/github_profile.png"
              alt="Bhargodev Arya"
              className="hero-photo"
            />
          </Col>
        </Row>
        <StatsBar />
      </Container>
    </section>
  );
};

export default Hero;
