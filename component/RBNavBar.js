import { useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Impact", href: "#impact" },
  { label: "Work", href: "#work" },
  { label: "Philosophy", href: "#philosophy" },
];

const RBNavBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav-fixed">
      <div className="nav-inner">
        <a href="/" className="nav-logo">
          Bhargo<span className="nav-logo-sep">.</span>dev
        </a>
        <button
          className="nav-mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? "\u2715" : "\u2630"}
        </button>
        <ul className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default RBNavBar;
