// Custom modules
import { cn } from '@/lib/utils';
import { getChange } from '@/lib/charts';

// Components
import { CountUp } from '@/components/CountUp';
import { Sparkline } from '@/components/charts/Sparkline';

// Types
import type { LucideIcon } from 'lucide-react';
import type { AnalyticsPeriod } from '@/types';

const toneClass = {
  up: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  down: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
  new: 'bg-primary/15 text-brand',
  flat: 'bg-muted text-muted-foreground',
} as const;

type StatCardProps = {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  days: number;
  period: AnalyticsPeriod;
  series: number[];
  hint?: string;
};

// One number with its change since the period before and a small trend line
export const StatCard = ({
  label,
  value,
  icon: Icon,
  color,
  days,
  period,
  series,
  hint,
}: StatCardProps) => {
  const change = getChange(period);

  return (
    <div className='rounded-2xl border bg-card p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-glow motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
      <div className='flex items-center justify-between'>
        <span className='text-sm text-muted-foreground'>{label}</span>

        <span
          className='grid size-8 place-items-center rounded-lg'
          style={{ backgroundColor: `${color}26`, color }}
        >
          <Icon className='size-4' />
        </span>
      </div>

      <CountUp
        value={value}
        className='mt-2 block font-display text-4xl font-bold tracking-tight'
      />

      <div className='mt-2 flex flex-wrap items-center gap-2 text-sm'>
        {change && (
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-xs font-semibold',
              toneClass[change.tone],
            )}
          >
            {change.label}
          </span>
        )}

        <span className='text-muted-foreground'>
          {period.current} in {days} days
        </span>
      </div>

      {hint && <p className='mt-1 text-xs text-muted-foreground'>{hint}</p>}

      <div className='mt-3'>
        <Sparkline
          values={series}
          color={color}
        />
      </div>
    </div>
  );
};