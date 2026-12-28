import { describe, expect, it } from "vitest";
import { formatTimecode, INTRO_HOLD_MS } from "@/components/intro/introTiming";
import { getIntroExitTransition } from "@/components/intro/introTransition";

describe("intro timing", () => {
  it("includes the shutter opening in the four seconds", () => {
    expect(INTRO_HOLD_MS + getIntroExitTransition(false).duration * 1000).toBe(4000);
  });

  it("rolls the 24 fps counter over on whole seconds", () => {
    expect(formatTimecode(0)).toBe("00:00:00:00");
    expect(formatTimecode(999)).toBe("00:00:00:23");
    expect(formatTimecode(1000)).toBe("00:00:01:00");
    expect(formatTimecode(3500)).toBe("00:00:03:12");
  });
});
