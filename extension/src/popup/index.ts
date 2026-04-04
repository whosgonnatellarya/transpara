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
      const badTitleTokens = [
        "subtotal",
        "cart",
        "checkout",
        "sign in",
        "your account",
        "home",
      ];

      const clean = (value: string | null | undefined) => (value ?? "").trim();
      const isUsefulTitle = (value: string) => {
        if (!value) return false;
        const lowered = value.toLowerCase();
        return !badTitleTokens.some((token) => lowered === token || lowered.includes(`${token} (`));
      };

      const selectText = (selector: string) => clean(document.querySelector(selector)?.textContent);
      const selectAttr = (selector: string, attr: string) =>
        clean(document.querySelector(selector)?.getAttribute(attr));

      const titleCandidates = [
        selectText("#productTitle"),
        selectText("h1[data-automation-id='product-title']"),
        selectAttr("meta[property='og:title']", "content"),
        selectAttr("meta[name='twitter:title']", "content"),
        selectText("h1[itemprop='name']"),
        selectText("main h1"),
        selectText("h1"),
      ].filter(Boolean);

      let title = titleCandidates.find(isUsefulTitle) ?? "";
      if (!title) {
        const docTitle = clean(document.title)
          .replace(/^amazon\.com\s*[:\-]\s*/i, "")
          .replace(/\s*[|\-]\s*amazon(\.com)?$/i, "")
          .trim();
        title = isUsefulTitle(docTitle) ? docTitle : "Unknown Product";
      }

      const brandCandidates = [
        selectText("#bylineInfo"),
        selectText("a#bylineInfo"),
        selectText("[itemprop='brand']"),
        selectAttr("meta[name='brand']", "content"),
        clean((document.querySelector("[data-brand]") as HTMLElement | null)?.dataset.brand),
      ]
        .map((v) => v.replace(/^visit the\s+/i, "").replace(/\s+store$/i, "").trim())
        .filter(Boolean);

      const brand = brandCandidates[0] || "Unknown Brand";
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
    if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
      output.textContent =
        "Failed to reach backend at http://localhost:8000. Start the FastAPI server first.";
    } else {
      output.textContent = error instanceof Error ? error.message : "Unknown error";
    }
  } finally {
    analyzeBtn.disabled = false;
  }
}

analyzeBtn.addEventListener("click", () => {
  void analyzeActiveTab();
});
