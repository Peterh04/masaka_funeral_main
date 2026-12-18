import Button from "./Button.jsx";
import useContactForm from "../hooks/useContactForm.js";
import "../styles/ContactForm.css";

// variant: 'light' | 'dark'
export default function ContactForm({ variant = "dark" }) {
  const { values, errors, status, handleChange, handleSubmit } =
    useContactForm();

  const field = (name, label, type = "text", extra = {}) => (
    <div className="contact-form__field">
      <label htmlFor={`cf-${name}`}>{label}</label>
      <input
        id={`cf-${name}`}
        name={name}
        type={type}
        value={values[name]}
        onChange={handleChange}
        aria-invalid={Boolean(errors[name])}
        {...extra}
      />
      {errors[name] && (
        <span className="contact-form__error" role="alert">
          {errors[name]}
        </span>
      )}
    </div>
  );

  return (
    <form
      className={`contact-form contact-form--${variant}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {field("name", "Your name", "text", { autoComplete: "name" })}
      <div className="contact-form__row">
        {field("phone", "Phone number", "tel", { autoComplete: "tel" })}
        {field("email", "Email", "email", { autoComplete: "email" })}
      </div>
      <div className="contact-form__field">
        <label htmlFor="cf-message">How can we help you?</label>
        <textarea
          id="cf-message"
          name="message"
          rows="4"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <span className="contact-form__error" role="alert">
            {errors.message}
          </span>
        )}
      </div>
      <div className="contact-form__actions">
        <Button type="submit" arrow disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </Button>
        {status === "sent" && (
          <p className="contact-form__note" role="status">
            Thank you. We will be in touch shortly.
          </p>
        )}
        {status === "failed" && (
          <p className="contact-form__note" role="alert">
            Something went wrong. Please call us instead.
          </p>
        )}
      </div>
    </form>
  );
}
