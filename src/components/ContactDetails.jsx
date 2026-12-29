import { site } from "../data/site.js";
import { phoneToHref } from "../utils/format.js";
import "../styles/ContactDetails.css";

// The ways to reach us. Edit the details in data/site.js.
export default function ContactDetails() {
  const items = [
    { label: "Call", value: site.phone, href: phoneToHref(site.phone) },
    { label: "WhatsApp", value: "Chat with us", href: site.whatsapp },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Visit", value: site.address },
    { label: "Opening hours", value: site.hours },
  ];

  return (
    <dl className="contact-details">
      {items.map((item) => (
        <div className="contact-details__item" key={item.label}>
          <dt>{item.label}</dt>
          <dd>
            {item.href ? <a href={item.href}>{item.value}</a> : item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
