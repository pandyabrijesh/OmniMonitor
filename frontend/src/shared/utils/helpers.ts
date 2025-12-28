export const formatNumber = (value: number): string =>
  value >= 1000 ? `${(value / 1000).toFixed(1)}K` : String(value);
