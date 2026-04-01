export type ProductInput = {
  title: string;
  brand: string;
  category?: string;
  metadata?: Record<string, string>;
};

export type Certification = {
  name: string;
  issuer: string;
  status: "verified" | "unverified" | "unknown";
};

export type Flag = {
  label: string;
  detail: string;
};

export type AlternativeProduct = {
  title: string;
  brand: string;
  reason: string;
  estimated_score: number;
};

export type SupplyNode = {
  stage: string;
  location: string;
  confidence: "high" | "medium" | "low";
};

export type AnalysisResult = {
  product: ProductInput;
  sustainability_score: number;
  ethics_score: number;
  origin_summary: string;
  certifications: Certification[];
  green_flags: Flag[];
  red_flags: Flag[];
  greenwashing_risk: "low" | "medium" | "high";
  explanation: string;
  alternatives: AlternativeProduct[];
  supply_path: SupplyNode[];
};
