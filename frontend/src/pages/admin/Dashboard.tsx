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
import { StatCard } from '@/components/dashboard/StatCard';
import { TopArticles } from '@/components/dashboard/TopArticles';
import { TopWriters } from '@/components/dashboard/TopWriters';

// Assets
import {
  EyeIcon,
  FileTextIcon,
  MessageSquareIcon,
  PenLineIcon,
  UsersIcon,
} from 'lucide-react';

// Types
import type { AdminAnalytics } from '@/types';

const COLORS = {
  views: '#8B5CF6',
  users: '#FBBF24',
  articles: '#34D399',
  comments: '#38BDF8',
  likes: '#F472B6',
} as const;

// The dashboard of the admin: the numbers of the whole site
export const Dashboard = () => {
  const analytics = useLoaderData() as AdminAnalytics;

  const { days, totals, periods, series, topics, topWriters, topArticles } =
    analytics;

  // The graph of views starts on the day we began to count views by day
  const viewsNote =
    analytics.viewsSince === null
      ? 'Views are counted for each day from now on.'
      : analytics.viewsSince > series.dates[0]
        ? `Views are counted for each day since ${formatDay(analytics.viewsSince)}.`
        : undefined;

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
          <h1 className='text-3xl font-bold tracking-tight'>Admin dashboard</h1>

          <p className='text-muted-foreground'>
            How the whole site is doing.
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-3'>
          <RangeTabs days={days} />

          <Button asChild>
            <Link
              to='/admin/blogs/create'
              viewTransition
            >
              <PenLineIcon />
              Write a blog
            </Link>
          </Button>
        </div>
      </motion.header>

      <motion.div
        className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'
        variants={fadeUp}
      >
        <StatCard
          label='Users'
          value={totals.users}
          icon={UsersIcon}
          color={COLORS.users}
          days={days}
          period={periods.users}
          series={series.users}
          hint={totals.bannedUsers > 0 ? `${totals.bannedUsers} banned` : undefined}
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
          label='Comments'
          value={totals.comments}
          icon={MessageSquareIcon}
          color={COLORS.comments}
          days={days}
          period={periods.comments}
          series={series.comments}
        />
      </motion.div>

      <motion.div
        className='grid gap-4 lg:grid-cols-3'
        variants={fadeUp}
      >
        <MetricChart
          className='lg:col-span-2'
          title='Growth'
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
              key: 'users',
              label: 'New users',
              values: series.users,
              color: COLORS.users,
            },
            {
              key: 'articles',
              label: 'Articles',
              values: series.articles,
              color: COLORS.articles,
            },
            {
              key: 'comments',
              label: 'Comments',
              values: series.comments,
              color: COLORS.comments,
            },
            {
              key: 'likes',
              label: 'Likes',
              values: series.likes,
              color: COLORS.likes,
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
          subtitle='The most read articles of the site'
        >
          <TopArticles
            articles={topArticles}
            showAuthor
          />
        </ChartCard>

        <ChartCard
          title='Top writers'
          subtitle='By reads'
        >
          <TopWriters writers={topWriters} />
        </ChartCard>
      </motion.div>
    </motion.div>
  );
};