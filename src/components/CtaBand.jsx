import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";
import "../styles/CtaBand.css";

// A dark green call-to-action card. Reused on Home and Services.
export default function CtaBand({ eyebrow, title, text, action }) {
  return (
    <section className="section section--flush-top cta-band-wrap">
      <div className="container">
        <Reveal className="cta-band">
          <div className="cta-band__copy">
            {eyebrow && <p className="cta-band__eyebrow">{eyebrow}</p>}
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          {action && (
            <Button to={action.to} arrow>
              {action.label}
            </Button>
          )}
        </Reveal>
      </div>
    </section>
  );
}
