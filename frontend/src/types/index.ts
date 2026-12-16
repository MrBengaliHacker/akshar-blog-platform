export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';

  avatar: string;
  bio?: string;
  isBanned: boolean;

  firstName?: string;
  lastName?: string;

  socialLinks?: {
    website?: string;
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    x?: string;
    youtube?: string;
  };

  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  
  banner: {
    url: string;
    width: number;
    height: number;
  };
  author: User;

  viewsCount: number;
  likesCount: number;
  commentsCount: number;

  status: 'draft' | 'published';

  // Old blogs have no topic saved, they count as General
  category?: string;

  publishedAt: string;
  updatedAt: string;
}

export interface Writer {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  bio?: string;
  blogsCount: number;
  viewsCount: number;
}

export interface Category {
  slug: string;
  name: string;
  count: number;
}

export interface Comment {
  _id: string;
  content: string;
  userId: User | null;
  blogId: Blog;
  createdAt: string;
  updatedAt: string;
}

export type PaginatedResponse<T, K extends string> = {
  limit: number;
  offset: number;
  total: number;
} & {
  [key in K]: T[];
};

export type FieldValidationError = {
  /**
   * Indicates that the error occurred because a field had an invalid value
   */
  type: 'field';
  /**
   * The location within the request where this field is
   */
  location: Location;
  /**
   * The path to the field which has a validation error
   */
  path: string;
  /**
   * The value of the field. It might be unset if the value is hidden.
   */
  value?: string;
  /**
   * The error message
   */
  msg: string;
};

export type ErrorCode =
  | 'BadRequest'
  | 'ValidationError'
  | 'AuthenticationError'
  | 'AuthorizationError'
  | 'NotFound'
  | 'ServerError';

export type ValidationError = {
  code: ErrorCode;
  errors: Record<string, FieldValidationError>;
};

export type ErrorResponse = {
  code: ErrorCode;
  message: string;
};

export interface ActionResponse<T = unknown> {
  ok: boolean;
  err?: ValidationError | ErrorResponse;
  data?: T;
}

export interface AuthResponse {
  accessToken: string;
  user: Pick<User, '_id' | 'username' | 'email' | 'role'>;
}

export interface BlogCreateResponse {
  blog: Blog;
}

export interface PublicProfileBlog extends Omit<Blog, 'author' | 'content'> {
  content?: never;
}

export interface PublicProfileResponse {
  user: Omit<User, 'email'>;
  blogs: PublicProfileBlog[];
}


// ----- Dashboard analytics (from /analytics/me and /analytics/admin) -----

export interface AnalyticsPeriod {
  current: number;
  previous: number;
}

export interface AnalyticsTopic {
  slug: string;
  name: string;
  count: number;
  views: number;
}

export interface AnalyticsPerson {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
}

export interface AnalyticsArticle {
  _id: string;
  slug: string;
  title: string;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  banner?: { url: string };
  author?: AnalyticsPerson | null;
}

export interface AnalyticsComment {
  _id: string;
  content: string;
  createdAt: string;
  userId: AnalyticsPerson | null;
  blogId: { title: string; slug: string } | null;
}

export interface AnalyticsWriter extends AnalyticsPerson {
  blogsCount: number;
  viewsCount: number;
}

export interface WriterAnalytics {
  days: number;
  viewsSince: string | null;
  totals: {
    articles: number;
    drafts: number;
    views: number;
    likes: number;
    comments: number;
  };
  periods: {
    views: AnalyticsPeriod;
    likes: AnalyticsPeriod;
    comments: AnalyticsPeriod;
    articles: AnalyticsPeriod;
  };
  series: {
    dates: string[];
    views: number[];
    likes: number[];
    comments: number[];
    articles: number[];
  };
  topics: AnalyticsTopic[];
  topArticles: AnalyticsArticle[];
  recentComments: AnalyticsComment[];
}

export interface AdminAnalytics {
  days: number;
  viewsSince: string | null;
  totals: {
    users: number;
    bannedUsers: number;
    articles: number;
    drafts: number;
    views: number;
    likes: number;
    comments: number;
  };
  periods: {
    users: AnalyticsPeriod;
    articles: AnalyticsPeriod;
    comments: AnalyticsPeriod;
    likes: AnalyticsPeriod;
    views: AnalyticsPeriod;
  };
  series: {
    dates: string[];
    users: number[];
    articles: number[];
    comments: number[];
    likes: number[];
    views: number[];
  };
  topics: AnalyticsTopic[];
  topWriters: AnalyticsWriter[];
  topArticles: AnalyticsArticle[];
}