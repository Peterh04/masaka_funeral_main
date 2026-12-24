import Reveal from "./Reveal.jsx";
import "../styles/StepsGrid.css";

// Numbered steps. columns: 3 or 4. text is optional per step.
export default function StepsGrid({ steps, columns = 3 }) {
  return (
    <ol className={`steps steps--${columns}`} style={{ "--cols": columns }}>
      {steps.map((step, i) => (
        <Reveal
          as="li"
          className="steps__item"
          key={step.title}
          delay={i * 120}
        >
          <span className="steps__number">{i + 1}</span>
          <h3>{step.title}</h3>
          {step.text && <p>{step.text}</p>}
        </Reveal>
      ))}
    </ol>
  );
}
