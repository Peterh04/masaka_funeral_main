import SectionHeading from "../SectionHeading.jsx";
import ServiceRow from "../ServiceRow.jsx";
import Button from "../Button.jsx";
import Reveal from "../Reveal.jsx";
import services from "../../data/services.js";

const featured = ["funeral-arrangement", "refrigerated-storage", "embalming"];

export default function ServicesPreview() {
  const items = services.filter((s) => featured.includes(s.id));
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading
          title="How we can help"
          text="A few of the ways we support families. Open any to see the full list."
          action={
            <Button to="/services" variant="outline" arrow>
              View all services
            </Button>
          }
        />
        <div className="services-preview">
          {items.map((service, i) => (
            <Reveal key={service.id} delay={i * 100}>
              <ServiceRow service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
