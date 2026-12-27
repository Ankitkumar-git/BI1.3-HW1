// Empty while developing (Vite forwards /books). Set VITE_API_URL to the backend's address when hosting.
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "")
