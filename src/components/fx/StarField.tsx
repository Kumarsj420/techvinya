/**
 * Four-point stars, the shape of Vinya AI's spark, scattered behind something in muted colour at
 * low opacity. Fixed positions (kept clear of the centre), so the server and browser draw the same
 * thing. Decorative only.
 */
const STARS: readonly [x: number, y: number, size: number, opacity: number][] = [
  [10, 12, 5, 0.21],
  [24, 6, 2.5, 0.13],
  [84, 10, 4, 0.18],
  [92, 26, 2.5, 0.12],
  [6, 38, 3, 0.13],
  [16, 70, 4.5, 0.17],
  [8, 88, 2.5, 0.12],
  [30, 92, 3, 0.14],
  [72, 90, 5, 0.2],
  [90, 78, 3, 0.13],
  [94, 52, 4, 0.16],
  [78, 4, 2, 0.1],
  [46, 6, 2, 0.09],
  [54, 95, 2, 0.09],
];

/** Small points between the stars. */
const DOTS: readonly [x: number, y: number][] = [
  [18, 22],
  [36, 14],
  [66, 16],
  [88, 40],
  [12, 56],
  [26, 80],
  [62, 84],
  [84, 64],
  [40, 88],
];

/** A four-point star centred on (x, y) with arms `r` long. */
const star = (x: number, y: number, r: number) => {
  const w = r * 0.22;
  return `M${x} ${y - r} L${x + w} ${y - w} L${x + r} ${y} L${x + w} ${y + w} L${x} ${y + r} L${x - w} ${y + w} L${x - r} ${y} L${x - w} ${y - w} Z`;
};

export function StarField({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 size-full text-muted ${className}`}
      aria-hidden="true"
    >
      {STARS.map(([x, y, r, opacity]) => (
        <path key={`${x}-${y}`} d={star(x, y, r)} fill="currentColor" opacity={opacity} />
      ))}
      {DOTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={0.45} fill="currentColor" opacity={0.16} />
      ))}
    </svg>
  );
}
