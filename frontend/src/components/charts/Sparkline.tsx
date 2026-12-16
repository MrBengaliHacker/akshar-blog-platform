// Custom modules
import { buildAreaPaths } from '@/lib/charts';

type SparklineProps = {
  values: number[];
  color: string;
};

// A tiny line that shows the trend
export const Sparkline = ({ values, color }: SparklineProps) => {
  const { line } = buildAreaPaths(values, 120, 32, 3);

  return (
    <svg
      viewBox='0 0 120 32'
      preserveAspectRatio='none'
      className='h-8 w-full'
      aria-hidden='true'
    >
      <path
        d={line}
        fill='none'
        stroke={color}
        strokeWidth='2'
        strokeLinejoin='round'
        strokeLinecap='round'
        vectorEffect='non-scaling-stroke'
      />
    </svg>
  );
};