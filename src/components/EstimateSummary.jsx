import { useState } from "react";
import Button from "./Button.jsx";
import { sendContactMessage } from "../services/api.js";
import { formatUGX } from "../utils/format.js";
import "../styles/ContactForm.css";
import "../styles/EstimateSummary.css";

export default function EstimateSummary({ lines, total, onReset }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("idle"); // idle | invalid | sending | sent | failed

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || lines.length === 0) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    const message = `Estimate request: ${lines.map((l) => `${l.name} (UGX ${formatUGX(l.price)})`).join(", ")}. Total: UGX ${formatUGX(total)}.`;
    try {
      await sendContactMessage({ name, phone, email: "", message });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="estimate">
      <p className="estimate__label">ESTIMATED TOTAL</p>
      <p className="estimate__total">UGX {formatUGX(total)}</p>
      <p className="estimate__note">
        Starting prices. We confirm the final cost with you.
      </p>

      <ul className="estimate__lines">
        {lines.length === 0 && (
          <li className="estimate__empty">Nothing selected yet.</li>
        )}
        {lines.map((line) => (
          <li key={line.key}>
            <span>{line.name}</span>
            <span>{formatUGX(line.price)}</span>
          </li>
        ))}
      </ul>

      <form
        className="contact-form contact-form--dark estimate__form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="contact-form__field">
          <label htmlFor="est-name">Your name</label>
          <input
            id="est-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>
        <div className="contact-form__field">
          <label htmlFor="est-phone">Phone number</label>
          <input
            id="est-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+256"
            autoComplete="tel"
          />
        </div>
        <Button
          type="submit"
          arrow
          disabled={status === "sending"}
          className="estimate__submit"
        >
          {status === "sending" ? "Sending..." : "Request a quote"}
        </Button>
        {status === "invalid" && (
          <p className="contact-form__note" role="alert">
            Please choose at least one item and add your name and phone number.
          </p>
        )}
        {status === "sent" && (
          <p className="contact-form__note" role="status">
            Thank you. We will call you with your quote.
          </p>
        )}
        {status === "failed" && (
          <p className="contact-form__note" role="alert">
            Something went wrong. Please call us instead.
          </p>
        )}
      </form>

      <button type="button" className="estimate__reset" onClick={onReset}>
        Clear selection
      </button>
    </div>
  );
}
