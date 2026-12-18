import PhotoFrame from "./PhotoFrame.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";
import "../styles/SplitSection.css";

// Photo on one side, text on the other. Reused for About, Pre-planning and later pages.
export default function SplitSection({
  title,
  text,
  action,
  image,
  imageAlt,
  imageLabel,
  shape,
  imageFirst = false,
  tint = false,
}) {
  return (
    <section
      className={`section section--flush-top split${imageFirst ? " split--image-first" : ""}${tint ? " section--tint" : ""}`}
    >
      <div className="container split__inner">
        <Reveal className="split__copy">
          <SectionHeading title={title} text={text} />
          {action && (
            <Button to={action.to} variant={action.variant || "accent"} arrow>
              {action.label}
            </Button>
          )}
        </Reveal>
        <Reveal className="split__media" delay={120}>
          <PhotoFrame
            src={image}
            alt={imageAlt}
            label={imageLabel}
            shape={shape}
          />
        </Reveal>
      </div>
    </section>
  );
}
