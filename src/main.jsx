import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { DscrCalculator } from "./screens/DscrCalculator.jsx";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <DscrCalculator />
  </StrictMode>,
);
