// All network calls live here. Set VITE_API_URL in your .env file when the backend is ready.
const API = import.meta.env.VITE_API_URL;

async function request(path, options) {
  const res = await fetch(`${API}${path}`, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

// Returns null when no API is configured, so callers can fall back to local data.
export async function getGuides(signal) {
  if (!API) return null;
  return request("/guides", { signal });
}

export async function sendContactMessage(payload) {
  if (!API) {
    await new Promise((resolve) => setTimeout(resolve, 600)); // demo only
    return { ok: true };
  }
  return request("/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
