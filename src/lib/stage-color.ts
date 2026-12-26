/**
 * Colour of the block behind a project's mockups: its brand colour, except
 * blue and orange brands, which get neutral graphite (Zain: no blue/orange).
 */
export function stageColor(accent: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16));
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b) || 1;
  const hue = (60 * (max === r ? (g - b) / d : max === g ? (b - r) / d + 2 : (r - g) / d + 4) + 360) % 360;
  return (hue > 190 && hue < 250) || (hue > 10 && hue < 34) ? "#7d7d76" : accent;
}
