import type { AnalyzeMessage, AnalyzeResponse } from "../shared/types";

const API_URL = "http://localhost:8000/api/analyze";

chrome.runtime.onMessage.addListener((message: AnalyzeMessage, _sender, sendResponse) => {
  if (message.type !== "TRANSPARA_ANALYZE") {
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message.payload),
  })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Backend error: ${res.status}`);
      }
      const data = await res.json();
      const response: AnalyzeResponse = { ok: true, data };
      sendResponse(response);
    })
    .catch((err: Error) => {
      const response: AnalyzeResponse = { ok: false, error: err.message };
      sendResponse(response);
    });

  return true;
});
