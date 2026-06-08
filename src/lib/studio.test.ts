import { describe, expect, it } from "vitest";
import {
  buildChatGptPrompt,
  calculateCosts,
  calculateVeoCost,
  defaultCalculatorState,
  defaultLessonInputs,
  normalizeAnnualPrice,
} from "./studio";

describe("studio cost helpers", () => {
  it("normalizes annual prices into monthly USD", () => {
    expect(normalizeAnnualPrice(144)).toBe(12);
    expect(normalizeAnnualPrice(199.99)).toBe(16.67);
  });

  it("uses custom CapCut override pricing", () => {
    const estimate = calculateCosts({
      ...defaultCalculatorState,
      useChatGPT: false,
      useHeyGen: false,
      useCanva: false,
      capCutOverride: 18.5,
    });

    expect(estimate.lineItems).toEqual([
      expect.objectContaining({
        id: "capcut",
        amount: 18.5,
      }),
    ]);
    expect(estimate.total).toBe(18.5);
  });

  it("calculates Veo per-second generated video costs", () => {
    expect(calculateVeoCost(12, 8, 0.1)).toBe(9.6);
    expect(calculateVeoCost(10, 15, 0.4)).toBe(60);
  });
});

describe("prompt generation", () => {
  it("creates a complete Bangla-to-Spanish lesson prompt", () => {
    const prompt = buildChatGptPrompt(defaultLessonInputs);

    expect(prompt).toContain("Seasons of the year in Spanish");
    expect(prompt).toContain("Bangla");
    expect(prompt).toContain("la primavera");
    expect(prompt).toContain("Vocabulary table");
    expect(prompt).toContain("Call to action");
  });
});
