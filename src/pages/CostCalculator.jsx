import { useSearchParams } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import OptionButton from "../components/OptionButton.jsx";
import EstimateSummary from "../components/EstimateSummary.jsx";
import useEstimate, { toggleServices } from "../hooks/useEstimate.js";
import { coffins, graves } from "../data/calculator.js";
import "../styles/CostCalculator.css";

export default function CostCalculator() {
  const [params] = useSearchParams();
  const est = useEstimate(params.get("service"));

  return (
    <>
      <PageBanner
        title="Funeral cost calculator"
        text="Choose what you need. The estimate is a guide; we confirm the final cost with you."
        className="page-banner--overlap"
      />

      <section className="calc-section">
        <div className="container">
          <div className="calc">
            <div className="calc__options">
              <SectionHeading
                title="Build your estimate"
                text="Tap what you need. The total updates as you go."
              />

              <h3 className="calc__group">Services</h3>
              <div className="calc__stack">
                {toggleServices.map((service) => (
                  <OptionButton
                    key={service.id}
                    title={service.title}
                    text={service.summary}
                    price={service.price}
                    selected={est.selected.includes(service.id)}
                    onClick={() => est.toggleService(service.id)}
                  />
                ))}
              </div>

              <h3 className="calc__group">Coffin or casket</h3>
              <div className="calc__tiles">
                {coffins.map((coffin) => (
                  <OptionButton
                    key={coffin.id}
                    variant="tile"
                    title={coffin.name}
                    price={coffin.price}
                    selected={est.coffinId === coffin.id}
                    onClick={() => est.pickCoffin(coffin.id)}
                  />
                ))}
              </div>

              <h3 className="calc__group">Grave construction</h3>
              <div className="calc__tiles">
                {graves.map((grave) => (
                  <OptionButton
                    key={grave.id}
                    variant="tile"
                    title={grave.name}
                    price={grave.price}
                    selected={est.graveId === grave.id}
                    onClick={() => est.pickGrave(grave.id)}
                  />
                ))}
              </div>
            </div>

            <aside className="calc__summary" aria-live="polite">
              <EstimateSummary
                lines={est.lines}
                total={est.total}
                onReset={est.reset}
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
