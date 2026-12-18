import { site } from "../data/site.js";
import { phoneToHref } from "../utils/format.js";
import "../styles/TopBar.css";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <span>
          Call <a href={phoneToHref(site.phone)}>{site.phone}</a> ·{" "}
          <a href={site.whatsapp}>WhatsApp us</a>
        </span>
        <span className="topbar__address">{site.address}</span>
      </div>
    </div>
  );
}
