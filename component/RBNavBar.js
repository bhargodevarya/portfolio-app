import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";

const sections = ["hero", "about", "experience", "tech", "contact"];

const RBNavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: "-40% 0px -55% 0px",
      threshold: 0,
    });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Navbar
      expand="lg"
      className={`portfolio-nav${scrolled ? " scrolled" : ""}`}
    >
      <Container>
        <Navbar.Brand href="/#hero">
          Bhargodev
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="portfolio-navbar-nav" />
        <Navbar.Collapse id="portfolio-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              href="#hero"
              className={activeSection === "hero" ? "active" : ""}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="#about"
              className={activeSection === "about" ? "active" : ""}
            >
              About
            </Nav.Link>
            <Nav.Link
              href="#experience"
              className={activeSection === "experience" ? "active" : ""}
            >
              Experience
            </Nav.Link>
            <Nav.Link
              href="#tech"
              className={activeSection === "tech" ? "active" : ""}
            >
              Tech
            </Nav.Link>
            <Nav.Link
              href="#contact"
              className={activeSection === "contact" ? "active" : ""}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default RBNavBar;
