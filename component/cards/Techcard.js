import Card from "react-bootstrap/Card";

const Techcard = ({ title, shortDesc, image }) => {
  return (
    <Card id="cardId">
      <Card.Img id="beImg" variant="top" src={image} alt={title} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{shortDesc}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Techcard;
