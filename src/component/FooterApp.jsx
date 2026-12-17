import { Link } from "react-router-dom";
import "../styles/FooterApp.css";
import logo from "../assets/logo.png";
import { Container, Navbar } from "react-bootstrap";


const navLinks = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "RECIPES", to: "/recipes" },
  { label: "FAVORITE", to: "/favorite" },
];

const socials = [
  {
    name: "Twitter",
    href: "#",
    icon: (
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <>
        <circle cx="4" cy="4" r="2.2" />
        <rect x="1.8" y="8.5" width="4.4" height="13" />
        <path d="M9 8.5h4.2v1.9c.7-1.3 2.2-2.2 4.2-2.2 4 0 4.6 2.6 4.6 6V21.5h-4.4v-6c0-1.5-.3-2.7-1.9-2.7s-2.3 1.1-2.3 2.7v6H9z" />
      </>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="17.3" cy="6.7" r="1.3" />
      </>
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <>

      
        <circle cx="1" cy="12" r="4" fill="none"  strokeWidth="2.2" />

        <path
          fill="var(--ft-bg)"
          d="M13.5 21v-7h2.3l.4-3h-2.7V9.4c0-.8.3-1.4 1.4-1.4h1.4V5.3C15.7 5.2 14.9 5 14 5c-2 0-3.4 1.2-3.4 3.5V11H8.3v3h2.3v7z"
        />
      </>
    ),
  },
];

export default function FooterApp() {
  return (
    <footer className="ft">
      <Container className="ft-inner">
        {/* ===== Top row: logo + nav ===== */}
        <div className="ft-top">
          {/* Replace with your logo image: <img src={logo} alt="Lezzora" className="ft-logo-img" /> */}
          <Navbar.Brand as={Link} to="/" className="navbar-logo">
          <img src={logo} alt="Lazzora" />
        </Navbar.Brand>

          <nav className="ft-nav" aria-label="Footer">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ===== Bottom row: social + copyright ===== */}
        <div className="ft-bottom">
          <div className="ft-social">
            <span>Follow Us</span>
            <ul>
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} aria-label={s.name} target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="ft-copy">Copyright © {new Date().getFullYear()}</p>
        </div>
      </Container>
    </footer>
  );
}