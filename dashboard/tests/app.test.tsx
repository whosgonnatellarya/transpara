import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { App } from "../src/App";

vi.mock("../src/api/client", () => ({
  analyzeProduct: vi.fn().mockResolvedValue({
    product: { title: "Nike Shoes", brand: "Nike", metadata: {} },
    sustainability_score: 60,
    ethics_score: 63,
    origin_summary: "Mock origin",
    certifications: [],
    green_flags: [],
    red_flags: [],
    greenwashing_risk: "low",
    explanation: "Mock explanation",
    alternatives: [],
    supply_path: [],
  }),
}));

describe("App", () => {
  it("renders hero content", () => {
    render(<App />);
    expect(screen.getByText("Transpara")).toBeInTheDocument();
  });

  it("submits and renders analysis summary", async () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Analyze Product" }));
    await waitFor(() => {
      expect(screen.getByText("Analysis Summary")).toBeInTheDocument();
    });
  });

  it("changes product inputs via demo selector", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Demo products"), { target: { value: "0" } });
    expect((screen.getByLabelText("Product title") as HTMLInputElement).value).toBe("Coca-Cola Can");
  });
});
