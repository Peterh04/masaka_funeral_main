import SectionHeading from "../SectionHeading.jsx";
import PhotoFrame from "../PhotoFrame.jsx";
import Button from "../Button.jsx";
import Reveal from "../Reveal.jsx";
import images from "../../assets/images/index.js";
import { site } from "../../data/site.js";

export default function VisitUs() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  return (
    <section className="section">
      <div className="container visit">
        <Reveal className="visit__copy">
          <SectionHeading title="Visit us" />
          <p className="visit__address">{site.address}</p>
          <p className="visit__meta">Opening hours: {site.hours}</p>
          <p className="visit__meta">Call or WhatsApp {site.phone}</p>
          <Button
            href={mapsUrl}
            variant="outline"
            arrow
            target="_blank"
            rel="noreferrer"
          >
            Get directions
          </Button>
        </Reveal>
        <Reveal className="visit__map" delay={120}>
          <div className="photo" style={{ aspectRatio: "16 / 10" }}>
            <iframe
              src="https://maps.google.com/maps?q=-0.3441235,31.7573493&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              title="MPS Funeral Homes location map"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
