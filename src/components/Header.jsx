import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./Button.jsx";
import images from "../assets/images/index.js";
import { navLinks, site } from "../data/site.js";
import "../styles/Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label={`${site.name} home`}>
          {images.logo ? (
            <img src={images.logo} alt={site.name} />
          ) : (
            <span className="header__wordmark">
              MPS <span>Funeral Home</span>
            </span>
          )}
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="main-nav"
          className={`header__nav${open ? " is-open" : ""}`}
          aria-label="Main"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className="header__link"
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/contact" arrow className="header__cta header__cta--menu">
            Get in touch
          </Button>
        </nav>

        <Button to="/contact" arrow className="header__cta header__cta--bar">
          Get in touch
        </Button>
      </div>
    </header>
  );
}
