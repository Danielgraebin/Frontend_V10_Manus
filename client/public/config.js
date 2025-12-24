// Runtime Configuration for ORKIO Frontend
// This file is served by the server and can be dynamically generated
// with environment variables at deploy time (e.g., Railway)

window.__ORKIO_API_BASE__ = (function() {
  // Priority 1: Environment variable injected by server
  const envVar = "%VITE_ORKIO_API_BASE%";
  if (envVar && envVar !== "%VITE_ORKIO_API_BASE%") {
    return envVar;
  }
  
  // Priority 2: Fallback to current origin
  return window.location.origin;
})();

console.log("[ORKIO Config] API Base:", window.__ORKIO_API_BASE__);
