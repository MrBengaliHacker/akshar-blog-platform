// Custom modules
import { cn } from '@/lib/utils';

type ChartCardProps = {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

// The box around a chart or a list on the dashboard
export const ChartCard = ({
  title,
  subtitle,
  action,
  className,
  children,
}: ChartCardProps) => {
  return (
    <section className={cn('rounded-2xl border bg-card p-5', className)}>
      <div className='mb-5 flex flex-wrap items-start justify-between gap-3'>
        <div>
          <h2 className='text-lg font-semibold'>{title}</h2>

          {subtitle && (
            <p className='text-sm text-muted-foreground'>{subtitle}</p>
          )}
        </div>

        {action}
      </div>

      {children}
    </section>
  );
};