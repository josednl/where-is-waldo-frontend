import axiosInstance from '@/services/axiosInstance';

export const leaderboardsLoader = async () => {
  try {
    const res = await axiosInstance.get('/leaderboards');
    return res.data;
  } catch (error) {
    throw new Response('Failed to load games', { status: 500 });
  }
};
