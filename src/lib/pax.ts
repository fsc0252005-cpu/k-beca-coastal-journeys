// Passenger stepper rule: the value always stays between 1 and the vehicle's capacity.
// Kept as a pure function so the clamping can be unit-tested.

export const PAX_MIN = 1;

/** Private boats hold up to 7 seats; regular transfers and charters up to 40. */
export function paxLimit(service: string): number {
  return service === "privativo" ? 7 : 40;
}

/** Apply a +/- tap. An empty field counts as 1, so the first "+" lands on 2. */
export function nextPax(current: string | number, delta: number, max: number): string {
  const n = Number(current);
  const base = Number.isInteger(n) && n >= PAX_MIN ? n : PAX_MIN;
  return String(Math.min(max, Math.max(PAX_MIN, base + delta)));
}
