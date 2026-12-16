import { Link } from 'react-router';

// Custom modules
import { getUsername } from '@/lib/utils';

// Assets
import { EyeIcon, HeartIcon, MessageSquareIcon } from 'lucide-react';

// Types
import type { AnalyticsArticle } from '@/types';

type TopArticlesProps = {
  articles: AnalyticsArticle[];
  showAuthor?: boolean;
};

// The most read articles, with a bar that compares their views
export const TopArticles = ({ articles, showAuthor }: TopArticlesProps) => {
  if (articles.length === 0) {
    return (
      <p className='py-8 text-center text-sm text-muted-foreground'>
        No published articles yet
      </p>
    );
  }

  const maxViews = Math.max(...articles.map((article) => article.viewsCount), 1);

  return (
    <ol className='space-y-4'>
      {articles.map((article, index) => (
        <li
          key={article._id}
          className='flex items-center gap-4'
        >
          <span className='w-4 shrink-0 text-center text-sm font-semibold text-muted-foreground'>
            {index + 1}
          </span>

          {article.banner?.url && (
            <img
              src={article.banner.url}
              alt=''
              className='hidden h-10 w-14 shrink-0 rounded-md object-cover sm:block'
            />
          )}

          <div className='min-w-0 flex-1'>
            <Link
              to={`/blogs/${article.slug}`}
              viewTransition
              className='block truncate font-medium underline-offset-4 hover:underline'
            >
              {article.title}
            </Link>

            <div className='mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground'>
              {showAuthor && article.author && (
                <span>{getUsername(article.author)}</span>
              )}

              <span className='inline-flex items-center gap-1'>
                <EyeIcon className='size-3.5' />
                {article.viewsCount}
              </span>

              <span className='inline-flex items-center gap-1'>
                <HeartIcon className='size-3.5' />
                {article.likesCount}
              </span>

              <span className='inline-flex items-center gap-1'>
                <MessageSquareIcon className='size-3.5' />
                {article.commentsCount}
              </span>
            </div>

            <div className='mt-2 h-1.5 overflow-hidden rounded-full bg-muted'>
              <div
                className='h-full rounded-full bg-primary'
                style={{ width: `${(article.viewsCount / maxViews) * 100}%` }}
              />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
};