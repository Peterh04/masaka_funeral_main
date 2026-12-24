import PageBanner from "../components/PageBanner.jsx";
import SplitSection from "../components/SplitSection.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import StepsGrid from "../components/StepsGrid.jsx";
import TeamCard from "../components/TeamCard.jsx";
import CtaBand from "../components/CtaBand.jsx";
import Reveal from "../components/Reveal.jsx";
import images from "../assets/images/index.js";
import team from "../data/team.js";
import { highlights, workSteps, values } from "../data/about.js";
import "../styles/About.css";

export default function About() {
  return (
    <>
      <PageBanner
        title="About MPS Funeral Home"
        text="A dignified farewell at pocket friendly rates, with compassionate and comforting service."
      />

      <SplitSection
        flushTop={false}
        title="A non-profit with a mission"
        text="We are a non-profit organisation operating under Make People Stronger. Every service you choose helps us turn underdeveloped and inactive mortuary facilities across Uganda into fully operational centres. Our goal is that every family can reach dignified, compassionate and affordable funeral and mortuary care when they need it most."
        image={images.aboutMission}
        imageAlt="The MPS Funeral Home team at work"
        imageLabel="Photo"
        shape="arch-right"
        imageFirst
      />

      <section className="section section--tint">
        <div className="container">
          <SectionHeading title="What families can count on" />
          <div className="about-points">
            {highlights.map((item, i) => (
              <Reveal key={item.title} className="about-point" delay={i * 100}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title="Meet our team" />
          <div className="team">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 100}>
                <TeamCard member={member} photo={images.team?.[i]} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading title="How we work" />
          <StepsGrid steps={workSteps} columns={4} />
        </div>
      </section>

      <SplitSection
        flushTop={false}
        title="Why choose us"
        text="Choose us and make a difference. Every service you purchase helps us establish and improve decent funeral homes in communities across Uganda, so more families can reach dignified and affordable funeral care."
        image={images.whyChoose}
        imageAlt="A calm memorial setting"
        imageLabel="Photo"
        shape="arch"
      >
        <ul className="values">
          {values.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>
      </SplitSection>

      <CtaBand
        eyebrow="FREE CONSULTATION"
        title="Talk to us, no pressure"
        text="Tell us what your family needs and we will guide you through the options."
        action={{ label: "Inquire now", to: "/contact" }}
      />
    </>
  );
}
