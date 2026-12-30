import { useCallback, useState } from 'react';
import { Link, useLoaderData, useNavigate } from 'react-router';
import { motion, useScroll } from 'motion/react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { toast } from 'sonner';

// Custom Modules
import { getUsername, getReadingTime } from '@/lib/utils';
import { getCategoryName, useCategories } from '@/hooks/useCategories';
import { fadeUp, stagger } from '@/lib/motion';
import { aksharApi } from '@/api';

// Components
import { Page } from '@/components/Page';
import Avatar from 'react-avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { BlogPreview } from '@/components/Home/BlogPreview';
import { Button } from '@/components/ui/button';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { CommentSection } from '@/components/CommentSection';

// Custom hooks
import { useUser } from '@/hooks/useUser';

// Assets
import {
  ArrowLeftIcon,
  LinkIcon,
  MessageSquareIcon,
  ShareIcon,
  ThumbsUpIcon,
} from 'lucide-react';
import { FaFacebook, FaLinkedin, FaXTwitter } from 'react-icons/fa6';

// Types
import type { BlogDetailLoaderData } from '@/routes/loaders/user/blogDetail';
import type { DropdownMenuProps } from '@radix-ui/react-dropdown-menu';

interface ShareDropdownProps extends DropdownMenuProps {
  blogTitle: string;
}

export const ShareDropdown = ({
  blogTitle,
  children,
  ...props
}: ShareDropdownProps) => {
  const blogUrl = window.location.href;
  const shareText = 'Just read this insightful article and wanted to share!';

  const SHARE_LINKS = {
    x: `https://x.com/intent/post?url=${encodeURIComponent(blogUrl)}&text=${encodeURIComponent(`${shareText} ${blogTitle}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(blogUrl)}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(blogUrl)}&title=${encodeURIComponent(blogTitle)}&summary=${encodeURIComponent(shareText)}`,
  };

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(blogUrl);
      toast.success('Link copied!');
    } catch (err) {
      toast.error('Failed to copy!');
      console.error('Failed to copy: ', err);
    }
  }, [blogUrl]);

  const shareOnSocial = useCallback((platformUrl: string) => {
    window.open(platformUrl, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <DropdownMenu {...props}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>

      <DropdownMenuContent className='min-w-60'>
        <DropdownMenuItem onSelect={handleCopy}>
          <LinkIcon />
          Copy link
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={() => shareOnSocial(SHARE_LINKS.x)}>
          <FaXTwitter />
          Share on X
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={() => shareOnSocial(SHARE_LINKS.facebook)}>
          <FaFacebook />
          Share on Facebook
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={() => shareOnSocial(SHARE_LINKS.linkedin)}>
          <FaLinkedin />
          Share on LinkedIn
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const BlogDetail = () => {
  const navigate = useNavigate();
  const user = useUser();

  const { blog, liked: initialLiked, related } =
    useLoaderData() as BlogDetailLoaderData;

  const categoryName = getCategoryName(useCategories(), blog.category);

  // The thin line at the top that shows how far you have read
  const { scrollYProgress } = useScroll();

  const [liked, setLiked] = useState(initialLiked);
  const [likesCount, setLikesCount] = useState(blog.likesCount);
  const [isLiking, setIsLiking] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit],
    content: blog.content,
    editable: false,
    autofocus: false,
  });

  const handleLikeToggle = useCallback(async () => {
    if (!user) {
      toast.error('Please login to like this blog');
      return;
    }

    if (isLiking) return;

    setIsLiking(true);

    const prevLiked = liked;
    const prevCount = likesCount;

    // Show the change at once, and go back if the server says no
    setLiked(!prevLiked);
    setLikesCount(prevLiked ? prevCount - 1 : prevCount + 1);

    try {
      if (prevLiked) {
        await aksharApi.delete(`/likes/blog/${blog._id}`);
      } else {
        await aksharApi.post(`/likes/blog/${blog._id}`);
      }
    } catch {
      setLiked(prevLiked);
      setLikesCount(prevCount);
      toast.error('Something went wrong');
    } finally {
      setIsLiking(false);
    }
  }, [user, isLiking, liked, likesCount, blog._id]);

  const author = blog.author;
  const authorName = author ? getUsername(author) : 'Deleted User';

  return (
    <Page>
      <motion.div
        aria-hidden='true'
        className='fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-[#7C3AED] to-[#60A5FA]'
        style={{ scaleX: scrollYProgress }}
      />

      <article className='container max-w-180'>
        <Button
          variant='ghost'
          size='sm'
          className='mb-6 -ms-2 text-muted-foreground'
          onClick={() => navigate(-1)}
        >
          <ArrowLeftIcon />
          Back
        </Button>

        {blog.status === 'draft' && (
          <div className='mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200'>
            This is a draft. Only you and the admins can see it.
          </div>
        )}

        <motion.header
          initial='from'
          animate='to'
          variants={stagger}
        >
          {categoryName && (
            <motion.div variants={fadeUp}>
              <Link
                to={`/blogs?category=${blog.category ?? 'general'}`}
                viewTransition
                className='mb-4 inline-block'
              >
                <Badge
                  variant='secondary'
                  className='hover:bg-primary/15'
                >
                  {categoryName}
                </Badge>
              </Link>
            </motion.div>
          )}

          <motion.h1
            className='text-4xl font-extrabold leading-[1.1] tracking-tight text-balance md:text-5xl'
            variants={fadeUp}
          >
            {blog.title}
          </motion.h1>

          <motion.div
            className='mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground'
            variants={fadeUp}
          >
            {author ? (
              <Link
                to={`/profile/${author._id}`}
                viewTransition
                className='flex items-center gap-2 font-medium text-foreground underline-offset-4 hover:underline'
              >
                <Avatar
                  name={authorName}
                  src={author.avatar || undefined}
                  size='32'
                  round
                />
                {authorName}
              </Link>
            ) : (
              <span className='font-medium italic'>{authorName}</span>
            )}

            <Separator
              orientation='vertical'
              className='data-vertical:h-1 data-vertical:w-1 rounded-full'
            />

            <span>{getReadingTime(editor?.getText() ?? '')} min read</span>

            <Separator
              orientation='vertical'
              className='data-vertical:h-1 data-vertical:w-1 rounded-full'
            />

            <span>
              {new Date(blog.publishedAt).toLocaleDateString('en-US', {
                dateStyle: 'medium',
              })}
            </span>
          </motion.div>
        </motion.header>

        <motion.figure
          className='relative mt-8'
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        >
          <div
            aria-hidden='true'
            className='absolute -inset-4 -z-10 rounded-4xl bg-linear-to-br from-[#7C3AED] to-[#3B82F6] opacity-20 blur-2xl'
          />

          <AspectRatio
            ratio={16 / 9}
            className='overflow-hidden rounded-2xl ring-1 ring-border'
          >
            <img
              src={blog.banner.url}
              width={blog.banner.width}
              height={blog.banner.height}
              alt={blog.title}
              className='size-full object-cover'
            />
          </AspectRatio>
        </motion.figure>

        <EditorContent
          editor={editor}
          className='mt-10 text-[1.0625rem] md:text-lg'
        />

        {/* Stays at the bottom of the screen while you read */}
        <div className='sticky bottom-6 z-30 mt-10 flex w-fit items-center gap-1 rounded-full glass px-2 py-1 shadow-lg mx-auto'>
          <Button
            variant='ghost'
            size='sm'
            aria-label={liked ? 'Remove like' : 'Like'}
            aria-pressed={liked}
            onClick={handleLikeToggle}
          >
            <ThumbsUpIcon className={liked ? 'fill-current text-brand' : undefined} />
            {likesCount}
          </Button>

          <Button
            variant='ghost'
            size='sm'
            aria-label='Go to comments'
            asChild
          >
            <a href='#comments'>
              <MessageSquareIcon />
              {blog.commentsCount}
            </a>
          </Button>

          <ShareDropdown blogTitle={blog.title}>
            <Button
              variant='ghost'
              size='sm'
              aria-label='Share'
            >
              <ShareIcon />
              Share
            </Button>
          </ShareDropdown>
        </div>

        {author && (
          <div className='mt-10 flex items-center gap-4 rounded-2xl border bg-card p-5'>
            <Avatar
              name={authorName}
              src={author.avatar || undefined}
              size='48'
              round
            />

            <div className='min-w-0 flex-1'>
              <p className='text-sm text-muted-foreground'>Written by</p>

              <p className='truncate font-semibold'>{authorName}</p>
            </div>

            <Button
              variant='outline'
              asChild
            >
              <Link
                to={`/profile/${author._id}`}
                viewTransition
              >
                View profile
              </Link>
            </Button>
          </div>
        )}

        <section
          id='comments'
          className='mt-12 scroll-mt-24'
        >
          <CommentSection
            blogId={blog._id}
            commentsCount={blog.commentsCount}
          />
        </section>
      </article>

      {related.length > 0 && (
        <section className='container mt-16'>
          <h2 className='mb-6 text-2xl font-bold tracking-tight'>Keep reading</h2>

          <ul className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {related.map((item) => (
              <li key={item.slug}>
                <BlogPreview blog={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </Page>
  );
};