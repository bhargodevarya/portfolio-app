import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Techcard from "../component/cards/Techcard";

const About = () => {
  return (
    <section className="section-dark" style={{ paddingTop: "7rem" }} id="about">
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
  );
};

export default About;
