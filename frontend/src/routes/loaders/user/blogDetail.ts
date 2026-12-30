import { data } from 'react-router';

// Custom modules
import { aksharApi } from '@/api';

// Types
import type { LoaderFunction } from 'react-router';
import type { Blog } from '@/types';
import { AxiosError } from 'axios';

export interface BlogDetailLoaderData {
  blog: Blog;
  liked: boolean;
  related: Blog[];
}

const blogDetailLoader: LoaderFunction = async ({ params }) => {
  const slug = params.slug;

  try {
    const { data: blogData } = await aksharApi.get(`/blogs/${slug}`);
    const blog = blogData.blog as Blog;

    // Like status and more blogs of the same topic. 
    // If one of them fails, the page still opens.
    const [liked, related] = await Promise.all([
      localStorage.getItem('accessToken')
        ? aksharApi
            .get(`/likes/blog/${blog._id}`)
            .then(({ data: likeData }) => Boolean(likeData.liked))
            .catch(() => false)
        : false,
      aksharApi
        .get('/blogs', {
          params: { category: blog.category ?? 'general', limit: 4 },
        })
        .then(({ data: list }) =>
          (list.blogs as Blog[])
            .filter((item) => item.slug !== blog.slug)
            .slice(0, 3),
        )
        .catch(() => [] as Blog[]),
    ]);

    return { ...blogData, liked, related } as BlogDetailLoaderData;
  } catch (err) {
    if (err instanceof AxiosError) {
      throw data(err.response?.data?.message || err.message, {
        status: err.response?.status || err.status,
        statusText: err.response?.data?.code || err.code,
      });
    }

    throw err;
  }
};

export default blogDetailLoader;