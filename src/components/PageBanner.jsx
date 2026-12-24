import { Link } from "react-router-dom";
import "../styles/PageBanner.css";

// Dark green title banner used at the top of every inner page.
export default function PageBanner({
  title,
  text,
  back = { to: "/", label: "Back to home" },
  className = "",
}) {
  return (
    <section className={`page-banner ${className}`.trim()}>
      <div className="container">
        {back && (
          <Link to={back.to} className="page-banner__back">
            &larr; {back.label}
          </Link>
        )}
        <h1 className="page-banner__title">{title}</h1>
        {text && <p className="page-banner__text">{text}</p>}
      </div>
    </section>
  );
}
