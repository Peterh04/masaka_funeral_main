import { Link } from "react-router-dom";
import { site } from "../data/site.js";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span className="footer__tagline">{site.tagline}</span>
        <Link to="/privacy-policy">Privacy policy</Link>
      </div>
    </footer>
  );
}
