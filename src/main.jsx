import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);

const key = import.meta.env.VITE_POSTHOG_KEY;
if (key && import.meta.env.PROD) {
  const startAnalytics = async () => {
    const { default: posthog } = await import("posthog-js");
    posthog.init(key, {
      api_host: "https://us.i.posthog.com",
      person_profiles: "never",
      capture_pageview: true,
      capture_pageleave: true,
    });
  };
  if (window.requestIdleCallback) window.requestIdleCallback(startAnalytics, { timeout: 2500 });
  else setTimeout(startAnalytics, 1000);
}
