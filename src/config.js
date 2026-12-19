const configuredApiUrl = import.meta.env.VITE_API_URL

export const API_URL = (
  configuredApiUrl || `http://${window.location.hostname}:8181`
).replace(/\/+$/, '')