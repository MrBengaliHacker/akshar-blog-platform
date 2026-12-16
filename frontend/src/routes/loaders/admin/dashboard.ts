import { data } from 'react-router';
import { AxiosError } from 'axios';

// Custom modules
import { aksharApi } from '@/api';

// Types
import type { LoaderFunction } from 'react-router';
import type { AdminAnalytics } from '@/types';

const RANGES = ['7', '30', '90'];

// The numbers and graphs of the whole site (?days=7, 30 or 90)
const dashboardLoader: LoaderFunction = async ({ request }) => {
  const days = new URL(request.url).searchParams.get('days') ?? '30';

  try {
    const { data: analytics } = await aksharApi.get('/analytics/admin', {
      params: { days: RANGES.includes(days) ? days : '30' },
    });

    return analytics as AdminAnalytics;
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

export default dashboardLoader;