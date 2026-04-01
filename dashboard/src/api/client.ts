import type { AnalysisResult, ProductInput } from "@transpara/shared";

const BASE_URL = "http://localhost:8000/api";

export async function analyzeProduct(payload: ProductInput): Promise<AnalysisResult> {
  const response = await fetch(`${BASE_URL}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Analysis failed: ${response.status}`);
  }

  return response.json() as Promise<AnalysisResult>;
}
