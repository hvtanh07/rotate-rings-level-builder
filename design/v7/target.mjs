// Target difficulty per level (v7 curve): normal levels rise every block, hard levels (10, 15, ..., 40) keep rising.
export const HARD = {10: 68, 15: 72, 20: 78, 25: 84, 30: 88, 35: 94, 40: 100};
export function target(n) {
  if (n <= 5) return null;
  if (HARD[n]) return HARD[n];
  if (n < 10) return [43, 46, 50, 54][n - 6];
  const b = Math.floor((n - 11) / 5), j = (n - 11) % 5;
  // levels that bring in a new piece (12 bomb, 17 lock, 22 gear) are a little easier
  return 46 + 4.5 * b + 2.5 * j - ([12, 17, 22].includes(n) ? 6 : 0);
}
