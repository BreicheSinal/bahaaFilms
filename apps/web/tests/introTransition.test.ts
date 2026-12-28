import { describe, expect, it } from "vitest";
import { getIntroExitTransition } from "@/components/intro/introTransition";

describe("intro exit", () => {
  it("opens the two panels in half a second", () => {
    expect(getIntroExitTransition(false).duration).toBe(0.5);
  });

  it("shortens the exit for reduced motion", () => {
    expect(getIntroExitTransition(true).duration).toBe(0.12);
  });
});
