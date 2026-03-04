// Popup script — sends messages to the active tab's content script

async function sendToTab(message: { type: string }) {
  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  if (!tab?.id) return;

  try {
    await chrome.tabs.sendMessage(tab.id, message);
  } catch {
    // Content script not running on this tab (chrome:// pages, etc.)
  }
}

document.getElementById("toggleBtn")?.addEventListener("click", () => {
  sendToTab({ type: "TOGGLE_TOOLBAR" });
});

document.getElementById("clearBtn")?.addEventListener("click", () => {
  sendToTab({ type: "CLEAR_ANNOTATIONS" });
});
