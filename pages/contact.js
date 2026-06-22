import React, { useState } from "react";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";

const Contact = () => {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const captureFormDetails = (e) => {
    e.preventDefault();
    const payload = { name, subject, message };
    axios
      .post(
        "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/contact",
        payload
      )
      .then(() => {
        alert("I will get back to you, promise. P.S. not the javascript one.");
        setName("");
        setSubject("");
        setMessage("");
      })
      .catch((err) => {
        console.log("Error while sending contact", err);
      });
  };

  return (
    <div id="contactFormId">
      <Container id="formContainer" className="container">
        <Row>
          <Col>
            <Form>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label className="myNavItem">Name</Form.Label>
                <Form.Control
                  type="text"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  placeholder="How should I address you"
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicSubject">
                <Form.Label className="myNavItem">Subject</Form.Label>
                <Form.Control
                  type="text"
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is this about?"
                  value={subject}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicText">
                <Form.Label className="myNavItem">Thoughts</Form.Label>
                <Form.Control
                  style={{ height: "150px" }}
                  as="textarea"
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="ok, tell me"
                  value={message}
                />
              </Form.Group>
              <Button
                variant="primary"
                onClick={captureFormDetails}
                type="button"
              >
                Submit
              </Button>
            </Form>
          </Col>
          <Col>
            <img
              style={{ height: "30rem", width: "45rem" }}
              src="/undraw_contact_us.svg"
              alt="contact us"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
