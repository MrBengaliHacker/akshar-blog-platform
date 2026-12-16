import { Link } from 'react-router';
import Avatar from 'react-avatar';

// Custom modules
import { getUsername } from '@/lib/utils';

// Types
import type { AnalyticsWriter } from '@/types';

// The writers with the most reads
export const TopWriters = ({ writers }: { writers: AnalyticsWriter[] }) => {
  if (writers.length === 0) {
    return (
      <p className='py-8 text-center text-sm text-muted-foreground'>
        No writers yet
      </p>
    );
  }

  return (
    <ol className='space-y-4'>
      {writers.map((writer, index) => (
        <li
          key={writer._id}
          className='flex items-center gap-4'
        >
          <span className='w-4 shrink-0 text-center text-sm font-semibold text-muted-foreground'>
            {index + 1}
          </span>

          <Avatar
            name={getUsername(writer)}
            src={writer.avatar || undefined}
            size='40'
            round
          />

          <div className='min-w-0 flex-1'>
            <Link
              to={`/profile/${writer._id}`}
              viewTransition
              className='block truncate font-medium underline-offset-4 hover:underline'
            >
              {getUsername(writer)}
            </Link>

            <p className='text-xs text-muted-foreground'>
              {writer.blogsCount} {writer.blogsCount === 1 ? 'article' : 'articles'} ·{' '}
              {writer.viewsCount} reads
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
};