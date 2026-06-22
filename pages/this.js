import axios from "axios";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const ThisComp = ({ technologies }) => {
  return (
    <div className="thisText">
      Built with loads of love and the following
      <Container fluid="sm">
        <Row xs={2} md={3}>
          {technologies.map((tech, index) => (
            <Col key={index} style={{ paddingTop: "2rem" }}>
              <a href={tech.url}>
                <img style={tech.style} src={tech.image} alt={tech.url} />
              </a>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export async function getStaticProps() {
  try {
    const response = await axios.get(
      "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/buildstack"
    );
    var parsedRes = JSON.parse(response.data.body);
    return { props: parsedRes };
  } catch {
    return { props: { technologies: [] } };
  }
}

export default ThisComp;
