import ContactForm from "./ContactForm.jsx";
import { site } from "../data/site.js";
import "../styles/ContactSection.css";

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-section__inner">
        <div className="contact-section__copy">
          <h2>We are here to help</h2>
          <p className="contact-section__lead">
            Call or WhatsApp {site.phone} and a member of our team will guide
            you.
          </p>
          <p className="contact-section__details">
            {site.address}
            <br />
            {site.email}
          </p>
        </div>
        <ContactForm variant="dark" />
      </div>
    </section>
  );
}
