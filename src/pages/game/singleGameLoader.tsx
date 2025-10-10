import type { LoaderFunctionArgs } from "react-router-dom";
import axiosInstance from "@/services/axiosInstance";

export async function singleGameLoader({ params }: LoaderFunctionArgs) {
  const slug = params.slug;
  if (!slug) {
    throw new Response("Game slug is required", { status: 400 });
  }

  try {
    const res = await axiosInstance.get(`/games/${slug}`);
    return res.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Response("Game not found", { status: 404 });
    }
    throw new Response("Error fetching game", { status: 500 });
  }
}
