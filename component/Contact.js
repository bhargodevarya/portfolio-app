import React, { useState, useEffect, useRef } from "react";
import Form from "react-bootstrap/Form";
import axios from "axios";

const CONTACT_API =
  "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/contact";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(CONTACT_API, formData);
      alert("Thank you for your message. I'll get back to you shortly.");
      setFormData({ name: "", subject: "", message: "" });
    } catch (err) {
      alert("Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <div className="section-header">
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let's Work Together</h2>
          <hr className="section-divider" />
        </div>

        <div className="contact-wrapper reveal" ref={sectionRef}>
          <Form className="contact-form" onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="contactName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="contactSubject">
              <Form.Label>Subject</Form.Label>
              <Form.Control
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="contactMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                name="message"
                placeholder="Your message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <button
              type="submit"
              className="btn-gradient"
              disabled={submitting}
            >
              {submitting ? "Sending..." : "Send"}
            </button>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
