import PageBanner from "../components/PageBanner.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ContactDetails from "../components/ContactDetails.jsx";
import ContactForm from "../components/ContactForm.jsx";
import VisitUs from "../components/home/VisitUs.jsx";
import Reveal from "../components/Reveal.jsx";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <>
      <PageBanner
        title="Contact us"
        text="Call, WhatsApp or write to us. We will guide you through the next step."
      />

      <section className="section">
        <div className="container contact-page">
          <Reveal>
            <SectionHeading
              title="We are here to help"
              text="Reach us in whichever way is easiest for you right now."
            />
            <ContactDetails />
          </Reveal>

          <Reveal delay={120} className="contact-card">
            <h2>Send us a message</h2>
            <ContactForm variant="light" />
          </Reveal>
        </div>
      </section>

      <VisitUs />
    </>
  );
}
