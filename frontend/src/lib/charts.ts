// Helpers for the dashboard charts

export const CHART_WIDTH = 600;
export const CHART_HEIGHT = 200;

// The line and the filled area of a chart, inside a width x height box
export const buildAreaPaths = (
  values: number[],
  width = CHART_WIDTH,
  height = CHART_HEIGHT,
  pad = 10,
) => {
  const max = Math.max(...values, 1);

  const points = values.map((value, index) => ({
    x: values.length > 1 ? (index / (values.length - 1)) * width : width / 2,
    y: height - pad - (value / max) * (height - pad * 2),
  }));

  const line = points
    .map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');

  const first = points[0];
  const last = points[points.length - 1];

  const area =
    first && last
      ? `${line} L${last.x.toFixed(1)},${height} L${first.x.toFixed(1)},${height} Z`
      : '';

  return { line, area, points, max };
};

export type Change = {
  label: string;
  tone: 'up' | 'down' | 'flat' | 'new';
};

// The change since the period before, for example "+18%"
export const getChange = ({
  current,
  previous,
}: {
  current: number;
  previous: number;
}): Change | null => {
  if (current === 0 && previous === 0) return null;
  if (previous === 0) return { label: 'New', tone: 'new' };

  const percent = Math.round(((current - previous) / previous) * 100);

  return {
    label: `${percent > 0 ? '+' : ''}${percent}%`,
    tone: percent > 0 ? 'up' : percent < 0 ? 'down' : 'flat',
  };
};

export const formatDay = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

export const DONUT_COLORS = [
  '#7C3AED',
  '#60A5FA',
  '#F472B6',
  '#34D399',
  '#FBBF24',
  '#38BDF8',
  '#A78BFA',
];

// The parts of a donut chart (a circle with radius 44)
export const getDonutSegments = (
  rows: { label: string; value: number }[],
  radius = 44,
) => {
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return rows.map((row, index) => {
    const length = total ? (row.value / total) * circumference : 0;

    const segment = {
      ...row,
      color: DONUT_COLORS[index % DONUT_COLORS.length],
      length,
      offset,
      circumference,
      percent: total ? Math.round((row.value / total) * 100) : 0,
    };

    offset += length;

    return segment;
  });
};