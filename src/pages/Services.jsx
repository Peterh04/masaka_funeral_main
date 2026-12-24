import PageBanner from "../components/PageBanner.jsx";
import ServiceDetail from "../components/ServiceDetail.jsx";
import CtaBand from "../components/CtaBand.jsx";
import Reveal from "../components/Reveal.jsx";
import services from "../data/services.js";
import "../styles/Services.css";

export default function Services() {
  return (
    <>
      <PageBanner
        title="Funeral and mortuary services"
        text="Every service has a clear starting price. Final costs are confirmed with you before we begin."
      />

      <section className="section services-page">
        <div className="container">
          <div className="services-page__list">
            {services.map((service) => (
              <Reveal key={service.id}>
                <ServiceDetail service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="WE ARE HERE TO HELP"
        title="Not sure what your family needs?"
        text="Tell us what has happened and we will explain the options calmly."
        action={{ label: "Talk to us", to: "/contact" }}
      />
    </>
  );
}
