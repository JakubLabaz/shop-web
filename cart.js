// Cart total, rounded to whole cents.
export function cartTotal(prices) {
  const sum = prices.reduce((a, b) => a + b, 0);
  return Math.round(sum * 100) / 100;
}