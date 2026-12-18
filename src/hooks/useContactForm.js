import { useState } from "react";
import { sendContactMessage } from "../services/api.js";

const empty = { name: "", phone: "", email: "", message: "" };

export default function useContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Please tell us your name.";
    if (!values.phone.trim() && !values.email.trim())
      next.phone = "Add a phone number or an email so we can reach you.";
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email))
      next.email = "That email does not look right.";
    if (!values.message.trim())
      next.message = "Please tell us how we can help.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      await sendContactMessage(values);
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return { values, errors, status, handleChange, handleSubmit };
}
