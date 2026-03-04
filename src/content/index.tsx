// =============================================================================
// Content Script — Agentation Chrome Extension
// =============================================================================

import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { PageFeedbackToolbarCSS } from "../components/toolbar";

// ---- Global toggle state (outside React so the listener can reach it) -------

let setToolbarVisible: ((fn: (v: boolean) => boolean) => void) | null = null;

// Register the message listener at module level — Chrome requires synchronous
// registration so the listener is active before any messages arrive.
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "TOGGLE_TOOLBAR") {
    setToolbarVisible?.((v) => !v);
    sendResponse({ ok: true });
  }
  return true;
});

// ---- Root App ---------------------------------------------------------------

function AgentationApp() {
  const [visible, setVisible] = useState(true);

  // Wire the module-level setter to this component's state updater
  setToolbarVisible = setVisible;

  if (!visible) return null;

  return (
    <PageFeedbackToolbarCSS
      copyToClipboard={true}
    />
  );
}

// ---- Mount ------------------------------------------------------------------

function mount() {
  if (
    window.location.protocol === "chrome-extension:" ||
    window.location.protocol === "about:"
  ) {
    return;
  }

  if (document.getElementById("agentation-ext-root")) return;

  const container = document.createElement("div");
  container.id = "agentation-ext-root";
  container.style.cssText =
    "position:fixed;z-index:2147483647;top:0;left:0;width:100vw;height:100vh;pointer-events:none;";
  document.documentElement.appendChild(container);

  ReactDOM.createRoot(container).render(
    <React.StrictMode>
      <AgentationApp />
    </React.StrictMode>
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mount);
} else {
  mount();
}
