import { Link } from "react-router-dom";
import PhotoFrame from "./PhotoFrame.jsx";
import "../styles/GuideCard.css";

export default function GuideCard({ guide }) {
  return (
    <Link to={`/guides/${guide.slug}`} className="guide-card">
      <PhotoFrame
        src={guide.image}
        alt={guide.title}
        label="Photo"
        ratio="16 / 9"
      />
      <div className="guide-card__body">
        <h3 className="guide-card__title">{guide.title}</h3>
        <span className="guide-card__more">
          Read more{" "}
          <span className="guide-card__arrow" aria-hidden="true">
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
}
