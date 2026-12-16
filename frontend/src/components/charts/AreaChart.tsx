import { useId, useMemo, useState } from 'react';

// Custom modules
import { cn } from '@/lib/utils';
import {
  CHART_HEIGHT,
  CHART_WIDTH,
  buildAreaPaths,
  formatDay,
} from '@/lib/charts';

type AreaChartProps = {
  dates: string[];
  values: number[];
  color: string;
  label: string;
  className?: string;
};

// A line chart with a soft area. Move the mouse (or a finger) over it to read the values.
export const AreaChart = ({
  dates,
  values,
  color,
  label,
  className,
}: AreaChartProps) => {
  const gradientId = `fill-${useId().replace(/\W/g, '')}`;
  const [active, setActive] = useState<number | null>(null);

  const { line, area, points } = useMemo(() => buildAreaPaths(values), [values]);

  const total = values.reduce((sum, value) => sum + value, 0);

  // Only 4 dates under the chart
  const lastIndex = values.length - 1;
  const labelIndexes = [
    ...new Set([
      0,
      Math.floor(lastIndex / 3),
      Math.floor((lastIndex * 2) / 3),
      lastIndex,
    ]),
  ].filter((index) => index >= 0);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    if (!rect.width || values.length === 0) return;

    const ratio = (event.clientX - rect.left) / rect.width;
    const index = Math.round(Math.min(1, Math.max(0, ratio)) * lastIndex);

    setActive(index);
  };

  const activePoint = active !== null ? points[active] : undefined;
  const leftPercent = activePoint ? (activePoint.x / CHART_WIDTH) * 100 : 0;
  const topPercent = activePoint ? (activePoint.y / CHART_HEIGHT) * 100 : 0;

  return (
    <div className={className}>
      <div
        role='img'
        aria-label={`${label} for each day, ${total} in total`}
        className='relative h-56 touch-pan-y'
        onPointerMove={handleMove}
        onPointerLeave={() => setActive(null)}
      >
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          preserveAspectRatio='none'
          className='absolute inset-0 size-full overflow-visible'
          aria-hidden='true'
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1='0'
              y1='0'
              x2='0'
              y2='1'
            >
              <stop
                offset='0'
                stopColor={color}
                stopOpacity='0.4'
              />
              <stop
                offset='1'
                stopColor={color}
                stopOpacity='0'
              />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1='0'
              x2={CHART_WIDTH}
              y1={CHART_HEIGHT * ratio}
              y2={CHART_HEIGHT * ratio}
              stroke='currentColor'
              strokeDasharray='4 4'
              className='text-border'
              vectorEffect='non-scaling-stroke'
            />
          ))}

          <path
            d={area}
            fill={`url(#${gradientId})`}
          />

          <path
            d={line}
            fill='none'
            stroke={color}
            strokeWidth='2.5'
            strokeLinejoin='round'
            strokeLinecap='round'
            vectorEffect='non-scaling-stroke'
          />
        </svg>

        {total === 0 && (
          <p className='absolute inset-0 grid place-items-center text-sm text-muted-foreground'>
            No data in this period yet
          </p>
        )}

        {activePoint && active !== null && (
          <>
            <span
              aria-hidden='true'
              className='absolute top-0 bottom-0 w-px bg-border'
              style={{ left: `${leftPercent}%` }}
            />

            <span
              aria-hidden='true'
              className='absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background'
              style={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`,
                backgroundColor: color,
              }}
            />

            <div
              aria-hidden='true'
              className={cn(
                'pointer-events-none absolute -translate-y-full whitespace-nowrap rounded-lg border bg-popover px-3 py-2 text-xs shadow-lg',
                leftPercent < 15
                  ? 'translate-x-0'
                  : leftPercent > 85
                    ? '-translate-x-full'
                    : '-translate-x-1/2',
              )}
              style={{
                left: `${leftPercent}%`,
                top: `calc(${topPercent}% - 12px)`,
              }}
            >
              <div className='text-muted-foreground'>{formatDay(dates[active])}</div>

              <div className='font-semibold'>
                {values[active]} {label.toLowerCase()}
              </div>
            </div>
          </>
        )}
      </div>

      <div className='mt-2 flex justify-between text-xs text-muted-foreground'>
        {labelIndexes.map((index) => (
          <span key={index}>{formatDay(dates[index])}</span>
        ))}
      </div>
    </div>
  );
};