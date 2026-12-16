import { Link } from 'react-router';

// Custom modules
import { cn } from '@/lib/utils';

const RANGES = [7, 30, 90] as const;

// Choose how many days the dashboard shows. It changes ?days= in the address.
export const RangeTabs = ({ days }: { days: number }) => {
  return (
    <nav
      aria-label='Time range'
      className='flex gap-1 rounded-full border bg-card p-1'
    >
      {RANGES.map((range) => (
        <Link
          key={range}
          to={`?days=${range}`}
          replace
          preventScrollReset
          aria-current={range === days ? 'true' : undefined}
          className={cn(
            'rounded-full px-3 py-1 text-sm transition-colors',
            range === days
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {range} days
        </Link>
      ))}
    </nav>
  );
};