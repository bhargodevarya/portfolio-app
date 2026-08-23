import React, { useState } from "react";
import axios from "axios";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import PortFolioModal from "../component/PortFolioModal";
import { portfolios } from "../data/portfolioData";

const Portfolio = ({ portfolio }) => {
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
    <section className="section-dark" style={{ paddingTop: "7rem" }} id="portfolio">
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
      <PortFolioModal
        show={show}
        handleClick={() => setShow(false)}
        shortDesc={selected.shortDesc}
        longDesc={selected.longDesc}
        org={selected.org}
        designation={selected.designation}
      />
    </section>
  );
};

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

export default Portfolio;
