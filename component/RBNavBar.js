import { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";

const RBNavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      className={`navbar-dark-custom${scrolled ? " scrolled" : ""}`}
    >
      <Container>
        <Navbar.Brand href="/" className="navbar-brand-name">
          Bhargodev
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/#hero" className="nav-link-custom">Home</Nav.Link>
            <Nav.Link href="/#portfolio" className="nav-link-custom">Portfolio</Nav.Link>
            <Nav.Link href="/#about" className="nav-link-custom">About</Nav.Link>
            <Nav.Link href="/#contact" className="nav-link-custom">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default RBNavBar;
