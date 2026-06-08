import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("Spanish Lesson Studio", () => {
  it("renders the production dashboard on the first screen", () => {
    render(<App />);

    expect(screen.getAllByText("Spanish Lesson Studio").length).toBeGreaterThan(0);
    expect(screen.getByText("Prompt Builder")).toBeInTheDocument();
    expect(screen.getByText("Cost Model")).toBeInTheDocument();
    expect(screen.getByText("Default Stack")).toBeInTheDocument();
  });

  it("renders pricing source links for the seeded tools", () => {
    render(<App />);

    expect(screen.getAllByText("Pricing source")).toHaveLength(7);
  });
});
