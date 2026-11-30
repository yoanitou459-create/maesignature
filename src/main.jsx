import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("booking-widget-root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);