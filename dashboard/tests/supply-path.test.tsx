import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SupplyPath } from "../src/components/SupplyPath";

describe("SupplyPath", () => {
  it("renders empty state", () => {
    render(<SupplyPath nodes={[]} />);
    expect(screen.getByText(/No supply path data/i)).toBeInTheDocument();
  });

  it("renders node content", () => {
    render(<SupplyPath nodes={[{ stage: "Assembly", location: "Vietnam", confidence: "high" }]} />);
    expect(screen.getByText("Assembly")).toBeInTheDocument();
  });

  it("shows confidence label", () => {
    render(<SupplyPath nodes={[{ stage: "Shipping", location: "Global", confidence: "medium" }]} />);
    expect(screen.getByText(/Confidence: medium/i)).toBeInTheDocument();
  });
});
