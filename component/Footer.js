const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Impact", href: "#impact" },
  { label: "Work", href: "#work" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => (
  <footer className="site-footer">
    <div className="page-container">
      <div className="footer-inner">
        <ul className="footer-nav">
          {footerLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Bhargodev Arya. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
