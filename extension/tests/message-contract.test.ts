import { describe, expect, it } from "vitest";
import type { AnalyzeMessage } from "../src/shared/types";

describe("AnalyzeMessage contract", () => {
  it("accepts expected shape", () => {
    const message: AnalyzeMessage = {
      type: "TRANSPARA_ANALYZE",
      payload: { title: "Nike Shoes", brand: "Nike", metadata: {} },
    };
    expect(message.type).toBe("TRANSPARA_ANALYZE");
  });

  it("keeps payload title", () => {
    const message: AnalyzeMessage = {
      type: "TRANSPARA_ANALYZE",
      payload: { title: "Coca-Cola Can", brand: "Coca-Cola", metadata: {} },
    };
    expect(message.payload.title).toContain("Coca");
  });

  it("supports metadata map", () => {
    const message: AnalyzeMessage = {
      type: "TRANSPARA_ANALYZE",
      payload: { title: "X", brand: "Y", metadata: { source: "content-script" } },
    };
    expect(message.payload.metadata?.source).toBe("content-script");
  });
});
