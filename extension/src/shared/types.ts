import type { AnalysisResult, ProductInput } from "@transpara/shared";

export type AnalyzeMessage = {
  type: "TRANSPARA_ANALYZE";
  payload: ProductInput;
};

export type AnalyzeResponse = {
  ok: boolean;
  data?: AnalysisResult;
  error?: string;
};
