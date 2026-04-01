import { describe, expect, it } from "vitest";
import { extractProductInfo } from "../src/content/extract";

describe("extractProductInfo", () => {
  it("extracts og:title and brand meta", () => {
    document.head.innerHTML = '<meta property="og:title" content="Nike Shoes" /><meta name="brand" content="Nike" />';
    const result = extractProductInfo(document);
    expect(result.title).toBe("Nike Shoes");
    expect(result.brand).toBe("Nike");
  });

  it("falls back to h1 title", () => {
    document.head.innerHTML = "";
    document.body.innerHTML = "<h1>Coca-Cola Can</h1>";
    const result = extractProductInfo(document);
    expect(result.title).toBe("Coca-Cola Can");
  });

  it("uses default brand when unavailable", () => {
    document.head.innerHTML = "";
    document.body.innerHTML = "<h1>Unknown Product</h1>";
    const result = extractProductInfo(document);
    expect(result.brand).toBe("Unknown Brand");
  });
});
