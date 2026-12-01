export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8000"
)
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");

export const API_URL = `${API_BASE_URL}/api`;

export default API_BASE_URL;