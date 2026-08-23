import React, { useState } from "react";
import axios from "axios";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const Contact = () => {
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
    <section className="contact-section" style={{ paddingTop: "7rem" }} id="contact">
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
};

export default Contact;
