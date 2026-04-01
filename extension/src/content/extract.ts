import type { ProductInput } from "@transpara/shared";

export function extractProductInfo(doc: Document): ProductInput {
  const titleCandidate =
    doc.querySelector("meta[property='og:title']")?.getAttribute("content") ||
    doc.querySelector("h1")?.textContent ||
    doc.title;

  const brandCandidate =
    doc.querySelector("meta[name='brand']")?.getAttribute("content") ||
    doc.querySelector("[data-brand]")?.getAttribute("data-brand") ||
    "Unknown Brand";

  return {
    title: titleCandidate.trim(),
    brand: brandCandidate.trim(),
    metadata: {
      url: window.location.href,
    },
  };
}
