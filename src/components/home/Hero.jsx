import Button from "../Button.jsx";
import PhotoFrame from "../PhotoFrame.jsx";
import images from "../../assets/images/index.js";
import { site } from "../../data/site.js";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">MPS FUNERAL HOME, UGANDA</p>
          <h1 className="hero__title">
            Honouring every life with dignity and care.
          </h1>
          <p className="hero__text">
            Losing someone is hard. We are here to guide your family gently
            through every step of their farewell.
          </p>
          <div className="hero__actions">
            <Button to="/cost-calculator" arrow>
              Estimate your costs
            </Button>
            <Button to="/services" variant="ghost">
              See our services
            </Button>
          </div>
        </div>
        <div className="hero__media">
          <PhotoFrame
            src={images.hero}
            alt="White roses on a casket"
            label="Hero photo"
            ratio="5 / 4"
            shape="arch"
          />
          <div className="hero__tag">
            <span>Need help now?</span>
            <strong>Call {site.phone}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
