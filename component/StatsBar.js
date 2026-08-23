import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const stats = [
  { number: "20+", label: "Years Shipping" },
  { number: "8", label: "Orgs Built" },
  { number: "200+", label: "Engineers Led" },
];

const StatsBar = () => {
  return (
    <div className="stats-bar fade-in-up-delay-3">
      <Row>
        {stats.map((stat, index) => (
          <Col key={index} xs={4}>
            <div className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default StatsBar;
