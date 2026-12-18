import useAccordion from "../hooks/useAccordion.js";
import "../styles/FaqList.css";

export default function FaqList({ items }) {
  const [openIndex, toggle] = useAccordion(0);

  return (
    <div className="faq">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q} className={`faq__item${open ? " is-open" : ""}`}>
            <h3 className="faq__heading">
              <button
                type="button"
                className="faq__question"
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                onClick={() => toggle(i)}
              >
                <span>{item.q}</span>
                <span className="faq__sign" aria-hidden="true">
                  {open ? "\u2212" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              className="faq__panel"
              aria-hidden={!open}
            >
              <p className="faq__answer">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
