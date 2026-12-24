import { useState } from "react";
import services from "../data/services.js";
import { coffins, graves } from "../data/calculator.js";

// Grave finishing is chosen through the grave options, so it is not a simple toggle.
export const toggleServices = services.filter(
  (s) => s.id !== "grave-finishing",
);

// initialServiceId comes from the Services page ("Add to estimate" -> ?service=embalming).
export default function useEstimate(initialServiceId) {
  const known = services.some((s) => s.id === initialServiceId);
  const [selected, setSelected] = useState(() => {
    if (!known) return ["funeral-arrangement"];
    return toggleServices.some((s) => s.id === initialServiceId)
      ? [initialServiceId]
      : [];
  });
  const [coffinId, setCoffinId] = useState(null);
  const [graveId, setGraveId] = useState(
    initialServiceId === "grave-finishing" ? graves[0].id : null,
  );

  const toggleService = (id) =>
    setSelected((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  const pickCoffin = (id) => setCoffinId((cur) => (cur === id ? null : id));
  const pickGrave = (id) => setGraveId((cur) => (cur === id ? null : id));
  const reset = () => {
    setSelected([]);
    setCoffinId(null);
    setGraveId(null);
  };

  const lines = [
    ...toggleServices
      .filter((s) => selected.includes(s.id))
      .map((s) => ({ key: s.id, name: s.title, price: s.price })),
    ...coffins
      .filter((c) => c.id === coffinId)
      .map((c) => ({ key: c.id, name: c.name, price: c.price })),
    ...graves
      .filter((g) => g.id === graveId)
      .map((g) => ({ key: g.id, name: `Grave: ${g.name}`, price: g.price })),
  ];
  const total = lines.reduce((sum, line) => sum + line.price, 0);

  return {
    selected,
    coffinId,
    graveId,
    toggleService,
    pickCoffin,
    pickGrave,
    reset,
    lines,
    total,
  };
}
