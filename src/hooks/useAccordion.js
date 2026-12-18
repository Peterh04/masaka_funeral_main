import { useState } from "react";

// Only one item open at a time. Pass -1 to start with everything closed.
export default function useAccordion(initial = 0) {
  const [openIndex, setOpenIndex] = useState(initial);
  const toggle = (index) =>
    setOpenIndex((current) => (current === index ? -1 : index));
  return [openIndex, toggle];
}
