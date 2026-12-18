import "../styles/SectionHeading.css";

// eyebrow = small caps line above, bar = short orange line, action = optional element on the right.
export default function SectionHeading({
  eyebrow,
  title,
  text,
  bar = true,
  action,
  as: Tag = "h2",
}) {
  return (
    <div className="section-heading">
      <div className="section-heading__copy">
        {eyebrow ? (
          <p className="section-heading__eyebrow">{eyebrow}</p>
        ) : (
          bar && <span className="section-heading__bar" />
        )}
        <Tag className="section-heading__title">{title}</Tag>
        {text && <p className="section-heading__text">{text}</p>}
      </div>
      {action}
    </div>
  );
}
