import { Link } from 'react-router';
import Avatar from 'react-avatar';
import { formatDistanceToNowStrict } from 'date-fns';

// Custom modules
import { getUsername } from '@/lib/utils';

// Types
import type { AnalyticsComment } from '@/types';

// The latest comments on the blogs of the writer
export const RecentComments = ({ comments }: { comments: AnalyticsComment[] }) => {
  if (comments.length === 0) {
    return (
      <p className='py-8 text-center text-sm text-muted-foreground'>
        No comments yet
      </p>
    );
  }

  return (
    <ul className='space-y-5'>
      {comments.map((comment) => (
        <li
          key={comment._id}
          className='flex gap-3'
        >
          <div className='shrink-0'>
            <Avatar
              name={comment.userId ? getUsername(comment.userId) : 'Deleted User'}
              src={comment.userId?.avatar || undefined}
              size='36'
              round
            />
          </div>

          <div className='min-w-0 flex-1'>
            <p className='text-sm'>
              {comment.userId ? (
                <Link
                  to={`/profile/${comment.userId._id}`}
                  viewTransition
                  className='font-medium underline-offset-4 hover:underline'
                >
                  @{comment.userId.username}
                </Link>
              ) : (
                <span className='font-medium italic text-muted-foreground'>
                  Account deleted
                </span>
              )}

              <span className='text-muted-foreground'>
                {' '}
                · {formatDistanceToNowStrict(comment.createdAt, { addSuffix: true })}
              </span>
            </p>

            <p className='line-clamp-2 text-sm'>{comment.content}</p>

            {comment.blogId && (
              <Link
                to={`/blogs/${comment.blogId.slug}`}
                viewTransition
                className='block truncate text-xs text-muted-foreground underline-offset-4 hover:underline'
              >
                on {comment.blogId.title}
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};