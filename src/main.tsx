import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";

import App from "./App";
import { GlobalProvider } from "./context/global";

import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <GlobalProvider>
        <App />
      </GlobalProvider>
    </MotionConfig>
  </StrictMode>
);
