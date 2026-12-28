// Continuous cubic arcs let the feather bank without stopping mid-flight.
export function drift(seconds: number) {
  const knots = [
    // Time, lateral position, height, bank, roll about the shaft
    [0, 274, -377, 44, -25],
    [0.24, 200, -308, 23, 22],
    [0.65, -58, -210, 39, 53],
    [1.04, -224, -224, 65, -12],
    [1.25, -177, -194, 76, -46],
    [1.64, 52, -96, 62, 15],
    [1.99, 165, -102, 38, 48],
    [2.23, 132, -94, 17, 6],
    [2.63, 12, -29, -7, -25],
    [2.85, 2, 1, -2, -4],
    [3.04, -3, -2, 1.75, 3],
    [3.35, 0, 0, 0, 0],
  ];
  const last = knots.length - 1;
  const time = Math.min(seconds, knots[last][0]);
  const i = Math.max(0, knots.findIndex((k) => k[0] >= time) - 1);
  const start = knots[i];
  const end = knots[i + 1];
  const span = end[0] - start[0];
  const t = (time - start[0]) / span;
  function curve(channel: number) {
    function slope(index: number) {
      if (index === last) return 0;
      const a = knots[Math.max(index - 1, 0)];
      const b = knots[index + 1];
      return (b[channel] - a[channel]) / (b[0] - a[0]);
    }
    return (
      start[channel] +
      (end[channel] - start[channel]) * t * t * (3 - 2 * t) +
      span * t * (1 - t) * ((1 - t) * slope(i) - t * slope(i + 1))
    );
  }
  const air = Math.max(0, 1 - time / 2.85);
  const scale = 1 - 0.22 * air ** 1.6;
  const roll = curve(4) + 10 * air * Math.sin(17 * time);
  const bank = curve(3) + 2 * air * Math.sin(14 * time);
  return `translate(${curve(1)}px, ${curve(2)}px) perspective(950px) rotate(${bank}deg) rotate3d(.56,-.83,0,${roll}deg) scale(${scale})`;
}
