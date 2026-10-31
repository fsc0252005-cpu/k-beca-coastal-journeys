import { describe, expect, it } from "vitest";
import { nextSeats, SEATS_MAX, SEATS_RESET_THRESHOLD } from "./seats";

describe("nextSeats (urgency counter rule)", () => {
  it("decrements by the number of passengers", () => {
    expect(nextSeats(40, 1)).toBe(39);
    expect(nextSeats(40, 3)).toBe(37);
  });

  it("resets to 40 when it would drop below 5, so it never reaches zero", () => {
    expect(nextSeats(6, 1)).toBe(SEATS_MAX);
    expect(nextSeats(5, 1)).toBe(SEATS_MAX);
    expect(nextSeats(7, 4)).toBe(SEATS_MAX);
  });

  it("keeps counting down while at or above the reset threshold", () => {
    expect(nextSeats(7, 1)).toBe(6);
    expect(nextSeats(SEATS_RESET_THRESHOLD + 1, 1)).toBe(SEATS_RESET_THRESHOLD);
  });

  it("treats invalid passenger counts as a single seat", () => {
    expect(nextSeats(40, 0)).toBe(39);
    expect(nextSeats(40, Number.NaN)).toBe(39);
  });
});
