// Custom modules
import { getDonutSegments } from '@/lib/charts';

type DonutChartProps = {
  rows: { label: string; value: number }[];
  centerLabel: string;
};

// A ring that shows how a total is divided
export const DonutChart = ({ rows, centerLabel }: DonutChartProps) => {
  const segments = getDonutSegments(rows);
  const total = rows.reduce((sum, row) => sum + row.value, 0);

  if (total === 0) {
    return (
      <p className='py-10 text-center text-sm text-muted-foreground'>
        Nothing to show yet
      </p>
    );
  }

  return (
    <div className='flex flex-col items-center gap-5'>
      <div
        role='img'
        aria-label={`${centerLabel}: ${segments
          .map((segment) => `${segment.label} ${segment.percent}%`)
          .join(', ')}`}
        className='relative size-40'
      >
        <svg
          viewBox='0 0 120 120'
          className='size-full -rotate-90'
          aria-hidden='true'
        >
          <circle
            cx='60'
            cy='60'
            r='44'
            fill='none'
            stroke='currentColor'
            strokeWidth='16'
            className='text-muted'
          />

          {segments.map((segment) => (
            <circle
              key={segment.label}
              cx='60'
              cy='60'
              r='44'
              fill='none'
              stroke={segment.color}
              strokeWidth='16'
              strokeDasharray={`${segment.length} ${segment.circumference - segment.length}`}
              strokeDashoffset={-segment.offset}
            />
          ))}
        </svg>

        <div className='absolute inset-0 grid place-content-center text-center'>
          <span className='font-display text-3xl font-bold'>{total}</span>
          <span className='text-xs text-muted-foreground'>{centerLabel}</span>
        </div>
      </div>

      <ul className='w-full space-y-2 text-sm'>
        {segments.map((segment) => (
          <li
            key={segment.label}
            className='flex items-center gap-2'
          >
            <span
              aria-hidden='true'
              className='size-2.5 shrink-0 rounded-full'
              style={{ backgroundColor: segment.color }}
            />

            <span className='flex-1 truncate'>{segment.label}</span>

            <span className='text-muted-foreground'>
              {segment.value} · {segment.percent}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};