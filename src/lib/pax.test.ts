import { describe, expect, it } from "vitest";
import { nextPax, paxLimit } from "./pax";

describe("paxLimit", () => {
  it("caps the private boat at 7 seats", () => {
    expect(paxLimit("privativo")).toBe(7);
  });

  it("allows 40 seats on the regular transfer and the charter", () => {
    expect(paxLimit("regular")).toBe(40);
    expect(paxLimit("fretamento")).toBe(40);
    expect(paxLimit("")).toBe(40);
  });
});

describe("nextPax", () => {
  it("adds one passenger per tap on +", () => {
    expect(nextPax("2", 1, 7)).toBe("3");
  });

  it("removes one passenger per tap on -", () => {
    expect(nextPax("3", -1, 7)).toBe("2");
  });

  it("starts from 1 when nothing was chosen yet", () => {
    expect(nextPax("", 1, 7)).toBe("2");
    expect(nextPax("", -1, 7)).toBe("1");
  });

  it("never goes below 1 passenger", () => {
    expect(nextPax("1", -1, 7)).toBe("1");
    expect(nextPax("1", -5, 40)).toBe("1");
  });

  it("never goes above the capacity of the chosen service", () => {
    expect(nextPax("7", 1, 7)).toBe("7");
    expect(nextPax("40", 1, 40)).toBe("40");
  });
});
