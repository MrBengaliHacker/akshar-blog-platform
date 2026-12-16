import { Link, useLoaderData } from 'react-router';
import { motion } from 'motion/react';

// Custom modules
import { fadeUp, stagger } from '@/lib/motion';
import { formatDay } from '@/lib/charts';

// Components
import { Button } from '@/components/ui/button';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { DonutChart } from '@/components/charts/DonutChart';
import { MetricChart } from '@/components/dashboard/MetricChart';
import { RangeTabs } from '@/components/dashboard/RangeTabs';
import { RecentComments } from '@/components/dashboard/RecentComments';
import { StatCard } from '@/components/dashboard/StatCard';
import { TopArticles } from '@/components/dashboard/TopArticles';

// Custom hooks
import { useUser } from '@/hooks/useUser';

// Assets
import {
  EyeIcon,
  FileTextIcon,
  HeartIcon,
  MessageSquareIcon,
  PenLineIcon,
} from 'lucide-react';

// Types
import type { WriterAnalytics } from '@/types';

const COLORS = {
  views: '#8B5CF6',
  likes: '#F472B6',
  comments: '#38BDF8',
  articles: '#34D399',
} as const;

// The dashboard of a writer: numbers, graphs and the best articles
export const Overview = () => {
  const analytics = useLoaderData() as WriterAnalytics;
  const user = useUser();

  const { days, totals, periods, series, topics, topArticles, recentComments } =
    analytics;

  // The graph of views starts on the day we began to count views by day
  const viewsNote =
    analytics.viewsSince === null
      ? 'Views are counted for each day from now on.'
      : analytics.viewsSince > series.dates[0]
        ? `Views are counted for each day since ${formatDay(analytics.viewsSince)}.`
        : undefined;

  const isNew = totals.articles === 0 && totals.drafts === 0;

  return (
    <motion.div
      className='space-y-6 p-4 md:p-6'
      initial='from'
      animate='to'
      variants={stagger}
    >
      <motion.header
        className='flex flex-wrap items-end justify-between gap-4'
        variants={fadeUp}
      >
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>

          <p className='text-muted-foreground'>
            Hi {user?.username ?? 'there'}, here is how your writing is doing.
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-3'>
          <RangeTabs days={days} />

          <Button asChild>
            <Link
              to='/dashboard/blogs/create'
              viewTransition
            >
              <PenLineIcon />
              Write a blog
            </Link>
          </Button>
        </div>
      </motion.header>

      {isNew && (
        <motion.div
          className='rounded-2xl border bg-card p-6 text-center'
          variants={fadeUp}
        >
          <h2 className='text-xl font-semibold'>Write your first article</h2>

          <p className='mx-auto mt-1 max-w-md text-muted-foreground'>
            Your numbers and graphs appear here as soon as readers open your
            articles.
          </p>
        </motion.div>
      )}

      <motion.div
        className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'
        variants={fadeUp}
      >
        <StatCard
          label='Views'
          value={totals.views}
          icon={EyeIcon}
          color={COLORS.views}
          days={days}
          period={periods.views}
          series={series.views}
        />

        <StatCard
          label='Likes'
          value={totals.likes}
          icon={HeartIcon}
          color={COLORS.likes}
          days={days}
          period={periods.likes}
          series={series.likes}
        />

        <StatCard
          label='Comments'
          value={totals.comments}
          icon={MessageSquareIcon}
          color={COLORS.comments}
          days={days}
          period={periods.comments}
          series={series.comments}
        />

        <StatCard
          label='Articles'
          value={totals.articles}
          icon={FileTextIcon}
          color={COLORS.articles}
          days={days}
          period={periods.articles}
          series={series.articles}
          hint={
            totals.drafts > 0
              ? `${totals.drafts} ${totals.drafts === 1 ? 'draft' : 'drafts'} not published`
              : undefined
          }
        />
      </motion.div>

      <motion.div
        className='grid gap-4 lg:grid-cols-3'
        variants={fadeUp}
      >
        <MetricChart
          className='lg:col-span-2'
          title='Activity'
          subtitle={`Last ${days} days`}
          dates={series.dates}
          metrics={[
            {
              key: 'views',
              label: 'Views',
              values: series.views,
              color: COLORS.views,
              note: viewsNote,
            },
            {
              key: 'likes',
              label: 'Likes',
              values: series.likes,
              color: COLORS.likes,
            },
            {
              key: 'comments',
              label: 'Comments',
              values: series.comments,
              color: COLORS.comments,
            },
          ]}
        />

        <ChartCard title='Topics'>
          <DonutChart
            centerLabel='articles'
            rows={topics.map((topic) => ({
              label: topic.name,
              value: topic.count,
            }))}
          />
        </ChartCard>
      </motion.div>

      <motion.div
        className='grid gap-4 lg:grid-cols-3'
        variants={fadeUp}
      >
        <ChartCard
          className='lg:col-span-2'
          title='Top articles'
          subtitle='Your most read articles'
        >
          <TopArticles articles={topArticles} />
        </ChartCard>

        <ChartCard title='Recent comments'>
          <RecentComments comments={recentComments} />
        </ChartCard>
      </motion.div>
    </motion.div>
  );
};