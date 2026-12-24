import Button from "./Button.jsx";
import { formatUGX } from "../utils/format.js";
import "../styles/ServiceDetail.css";

// One full service entry. The id lets Home links like /services#embalming jump straight here.
export default function ServiceDetail({ service }) {
  return (
    <article className="service-detail" id={service.id}>
      <h2 className="service-detail__title">{service.title}</h2>
      <p className="service-detail__text">{service.details}</p>
      <div className="service-detail__side">
        <strong>From UGX {formatUGX(service.price)}</strong>
        <Button
          to={`/cost-calculator?service=${service.id}`}
          variant="outline"
          arrow
        >
          Add to estimate
        </Button>
      </div>
    </article>
  );
}
