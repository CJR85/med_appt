const configuredApiUrl = import.meta.env.VITE_API_URL
const fallbackApiUrl = import.meta.env.DEV
  ? `http://${window.location.hostname}:8181`
  : window.location.origin

export const API_URL = (
  configuredApiUrl || fallbackApiUrl
).replace(/\/+$/, '')