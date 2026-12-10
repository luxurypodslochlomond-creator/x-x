export const tollRemaining = (rate, passes) => 100 * Math.pow(1 - rate / 100, passes);
export const tollPercent = (value) => value > 0 && value < .005 ? '<0.01%' : `${Number(value.toFixed(2))}%`;
export const tollX = (passes) => 20 + passes * 5.6;
export const tollY = (value) => 24 + (100 - value) * 1.5;