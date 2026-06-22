import React, { useState } from "react";
import axios from "axios";
import Card from "react-bootstrap/Card";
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
    <div>
      <Container fluid="md">
        <Row xs={1} md={3}>
          {portfolio.map((p, index) => (
            <Col key={index} style={{ paddingTop: "2rem" }}>
              <Card style={{ width: "18rem" }}>
                <Card.Body>
                  <Card.Title>
                    {p.designation} at {p.organization}
                  </Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    {p.location}
                  </Card.Subtitle>
                  <Card.Text>{p.shortDesc}</Card.Text>
                  <Card.Link
                    href="#"
                    onClick={() =>
                      handleDetailsClick(
                        p.designation,
                        p.longDesc,
                        p.shortDesc,
                        p.organization
                      )
                    }
                  >
                    Details
                  </Card.Link>
                </Card.Body>
              </Card>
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
    </div>
  );
};

export async function getStaticProps() {
  try {
    const response = await axios.get(
      "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/portfolio"
    );
    var parsedRes = JSON.parse(response.data.body);
    return { props: parsedRes };
  } catch {
    return { props: portfolios };
  }
}

export default Portfolio;
