import axiosInstance from "@/services/axiosInstance";

export async function gamesLoader() {
  try {
    const res = await axiosInstance.get('/games');
    return res.data;
  } catch (error) {
    throw new Response('Failed to load games', { status: 500 });
  }
}
