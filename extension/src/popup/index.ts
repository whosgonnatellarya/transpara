const analyzeBtn = document.getElementById("analyzeBtn") as HTMLButtonElement;
const statusEl = document.getElementById("status") as HTMLParagraphElement;
const output = document.getElementById("output") as HTMLPreElement;

async function analyzeActiveTab() {
  analyzeBtn.disabled = true;
  statusEl.textContent = "Analyzing...";
  output.textContent = "";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab.id) {
    statusEl.textContent = "No active tab found.";
    analyzeBtn.disabled = false;
    return;
  }

  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      const title =
        document.querySelector("meta[property='og:title']")?.getAttribute("content") ||
        document.querySelector("h1")?.textContent ||
        document.title;
      const brand =
        document.querySelector("meta[name='brand']")?.getAttribute("content") ||
        (document.querySelector("[data-brand]") as HTMLElement | null)?.dataset.brand ||
        "Unknown Brand";
      return { title, brand };
    },
  });

  try {
    const response = await fetch("http://localhost:8000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...result, metadata: { source: "extension-popup" } }),
    });

    if (!response.ok) {
      throw new Error(`API failed with ${response.status}`);
    }

    const json = await response.json();
    statusEl.textContent = "Analysis complete";
    output.textContent = JSON.stringify(json, null, 2);
  } catch (error) {
    statusEl.textContent = "Could not analyze product";
    output.textContent = error instanceof Error ? error.message : "Unknown error";
  } finally {
    analyzeBtn.disabled = false;
  }
}

analyzeBtn.addEventListener("click", () => {
  void analyzeActiveTab();
});
