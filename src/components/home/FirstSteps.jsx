import SectionHeading from "../SectionHeading.jsx";
import Reveal from "../Reveal.jsx";
import steps from "../../data/steps.js";

export default function FirstSteps() {
  return (
    <section className="section section--tint">
      <div className="container">
        <SectionHeading
          eyebrow="IF SOMEONE HAS JUST PASSED AWAY"
          title="You do not have to do this alone"
        />
        <ol className="steps">
          {steps.map((step, i) => (
            <Reveal
              as="li"
              className="steps__item"
              key={step.title}
              delay={i * 120}
            >
              <span className="steps__number">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
