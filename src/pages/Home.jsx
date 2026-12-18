import Hero from "../components/home/Hero.jsx";
import FirstSteps from "../components/home/FirstSteps.jsx";
import ServicesPreview from "../components/home/ServicesPreview.jsx";
import VisitUs from "../components/home/VisitUs.jsx";
import CtaBand from "../components/CtaBand.jsx";
import SplitSection from "../components/SplitSection.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import PhotoFrame from "../components/PhotoFrame.jsx";
import GuideCard from "../components/GuideCard.jsx";
import FaqList from "../components/FaqList.jsx";
import Button from "../components/Button.jsx";
import Reveal from "../components/Reveal.jsx";
import ContactSection from "../components/ContactSection.jsx";
import useGuides from "../hooks/useGuides.js";
import images from "../assets/images/index.js";
import faqs from "../data/faqs.js";
import { trustPoints } from "../data/site.js";
import "../styles/Home.css";

export default function Home() {
  const { guides } = useGuides();

  return (
    <>
      <Hero />

      <section className="trust">
        <ul className="container trust__list">
          {trustPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <FirstSteps />
      <ServicesPreview />

      <CtaBand
        eyebrow="CLEAR PRICING"
        title="Know the cost before you call"
        text="Choose what your family needs and watch the total add up. No sign-up needed."
        action={{ label: "Estimate your costs", to: "/cost-calculator" }}
      />

      <SplitSection
        title="A non-profit that gives back"
        text="Every service you choose helps us build and upgrade dignified mortuary facilities in hospitals and communities across Uganda."
        action={{ label: "Our mission", to: "/about", variant: "outline" }}
        image={images.about}
        imageAlt="The MPS Funeral Home building"
        imageLabel="Photo: the MPS building"
        shape="arch-right"
        imageFirst
      />

      <SplitSection
        title="Plan ahead, ease the burden"
        text="Planning ahead is one of the most thoughtful gifts you can give your family. Your wishes are honoured, with less emotional and financial weight on them."
        action={{ label: "Start pre-planning", to: "/contact" }}
        image={images.preplan}
        imageAlt="A calm, quiet room"
        imageLabel="Photo"
      />

      {/* <section className="section section--flush-top">
        <div className="container">
          <SectionHeading
            title="Our facilities"
            bar={false}
            action={
              <Button to="/gallery" variant="outline" arrow>
                View gallery
              </Button>
            }
          />
          <div className="gallery">
            {images.gallery.map((src, i) => (
              <Reveal key={i} delay={i * 100}>
                <PhotoFrame
                  src={src}
                  alt="Our facilities"
                  label="Facility photo"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      <section className="section section--flush-top">
        <div className="container">
          <SectionHeading
            title="Guidance for difficult days"
            bar={false}
            action={
              <Button to="/guides" variant="outline" arrow>
                All guides
              </Button>
            }
          />
          <div className="guides">
            {guides.map((guide, i) => (
              <Reveal key={guide.id} delay={i * 100}>
                <GuideCard guide={guide} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container faq-layout">
          <SectionHeading
            title="Questions families ask us"
            text="Can't find your answer? Call or WhatsApp us and we will help."
          />
          <FaqList items={faqs} />
        </div>
      </section>

      <VisitUs />
      <ContactSection />
    </>
  );
}
