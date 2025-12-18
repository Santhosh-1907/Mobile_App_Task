import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../constants/storage";
import { Post } from "../types/post";

export async function savePostsCache(posts: Post[]) {
  await AsyncStorage.setItem(STORAGE_KEYS.POSTS_CACHE, JSON.stringify(posts));
  await AsyncStorage.setItem(STORAGE_KEYS.POSTS_CACHE_AT, String(Date.now()));
}

export async function loadPostsCache(): Promise<{ posts: Post[]; cachedAt: number | null }> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.POSTS_CACHE);
  const at = await AsyncStorage.getItem(STORAGE_KEYS.POSTS_CACHE_AT);
  if (!raw) return { posts: [], cachedAt: at ? Number(at) : null };
  try {
    return { posts: JSON.parse(raw), cachedAt: at ? Number(at) : null };
  } catch {
    return { posts: [], cachedAt: at ? Number(at) : null };
  }
}
