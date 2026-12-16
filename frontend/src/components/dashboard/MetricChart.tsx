import { useState } from 'react';

// Custom modules
import { cn } from '@/lib/utils';

// Components
import { AreaChart } from '@/components/charts/AreaChart';
import { ChartCard } from '@/components/dashboard/ChartCard';

type Metric = {
  key: string;
  label: string;
  values: number[];
  color: string;
  note?: string;
};

type MetricChartProps = {
  title: string;
  subtitle: string;
  dates: string[];
  metrics: Metric[];
  className?: string;
};

// One chart that can show different numbers (views, likes, comments, ...)
export const MetricChart = ({
  title,
  subtitle,
  dates,
  metrics,
  className,
}: MetricChartProps) => {
  const [activeKey, setActiveKey] = useState(metrics[0].key);

  const metric = metrics.find((item) => item.key === activeKey) ?? metrics[0];

  return (
    <ChartCard
      title={title}
      subtitle={subtitle}
      className={className}
      action={
        <div className='flex gap-1 rounded-full border p-1'>
          {metrics.map((item) => (
            <button
              key={item.key}
              type='button'
              aria-pressed={item.key === metric.key}
              onClick={() => setActiveKey(item.key)}
              className={cn(
                'rounded-full px-3 py-1 text-sm transition-colors',
                item.key === metric.key
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      }
    >
      <AreaChart
        dates={dates}
        values={metric.values}
        color={metric.color}
        label={metric.label}
      />

      {metric.note && (
        <p className='mt-3 text-xs text-muted-foreground'>{metric.note}</p>
      )}
    </ChartCard>
  );
};