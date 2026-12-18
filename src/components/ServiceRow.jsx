import { formatUGX } from "../utils/format.js";
import "../styles/ServiceRow.css";
import { Link } from "react-router";

export default function ServiceRow({ service }) {
  return (
    <Link to={`/services#${service.id}`} className="service-row">
      <h3 className="service-row__title">{service.title}</h3>
      <p className="service-row__text">{service.summary}</p>
      <span className="service-row__price">
        From UGX {formatUGX(service.price)}
      </span>
      <span className="service-row__arrow" aria-hidden="true">
        &rarr;
      </span>
    </Link>
  );
}
