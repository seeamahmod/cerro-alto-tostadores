export const LOW = 1200;
export const HIGH = 2300;

/** Share of the climb, 0 at 1,200 m and 1 at 2,300 m. */
export const share = (metres: number) => (metres - LOW) / (HIGH - LOW);

/** The way up as [distance, metres]. Both the drawn ridge and the marker on it use these points. */
export const ridge: [number, number][] = [
  [0, 1200], [0.05, 1270], [0.09, 1240], [0.15, 1390], [0.2, 1350], [0.26, 1500], [0.31, 1580], [0.35, 1530], [0.42, 1700],
  [0.47, 1760], [0.51, 1710], [0.58, 1880], [0.63, 1850], [0.7, 2010], [0.75, 1970], [0.82, 2120], [0.87, 2180], [0.91, 2140], [1, 2300],
];

export function altitudeAt(distance: number) {
  const x = Math.min(1, Math.max(0, distance));
  const i = Math.max(1, ridge.findIndex(([d]) => d >= x));
  const [x0, m0] = ridge[i - 1];
  const [x1, m1] = ridge[i];
  return m0 + ((m1 - m0) * (x - x0)) / (x1 - x0);
}

export const ridgePath = `M${ridge.map(([x, m]) => `${x * 1000} ${100 - share(m) * 100}`).join(" L")}`;

/** Where on the ridge an altitude is first reached. */
export const distanceAt = (metres: number) => {
  for (let d = 0; d <= 1; d += 0.002) if (altitudeAt(d) >= metres) return d;
  return 1;
};
