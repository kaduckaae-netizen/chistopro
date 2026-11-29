import priceData from "./prices.json";

export const prices = priceData;
export const services = ["regular", "deep", "renovation", "office"] as const;
export const extras = ["windows", "fridge", "oven", "sofa"] as const;
export type Service = (typeof services)[number];
export type Extra = (typeof extras)[number];

export const limits = { area: { min: 15, max: 500 }, bathrooms: { min: 0, max: 12 }, extras: { min: 0, max: 30 } };
export type Estimate = { service: Service; area: number; bathrooms: number; extras: Record<Extra, number> };

export const defaultEstimate: Estimate = { service: "regular", area: 55, bathrooms: 1, extras: { windows: 0, fridge: 0, oven: 0, sofa: 0 } };

export function calculate(estimate: Estimate) {
  const { perM2, minimum } = prices.rates[estimate.service];
  const base = Math.max(estimate.area * perM2, minimum);
  const bathrooms = Math.max(estimate.bathrooms - prices.includedBathrooms, 0) * prices.extraBathroom;
  const options = extras.reduce((sum, key) => sum + estimate.extras[key] * prices.extras[key], 0);
  return { base, bathrooms, options, total: base + bathrooms + options };
}

const numberFormat = new Intl.NumberFormat("ru-RU");
export const rubles = (value: number) => `${numberFormat.format(value)} ₽`;
