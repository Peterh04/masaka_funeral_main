import { useEffect, useState } from "react";
import { getGuides } from "../services/api.js";
import fallbackGuides from "../data/guides.js";

export default function useGuides() {
  const [guides, setGuides] = useState(fallbackGuides);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    getGuides(controller.signal)
      .then((data) => {
        if (data) setGuides(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  return { guides, loading, error };
}
