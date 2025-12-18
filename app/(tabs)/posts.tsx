import { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import { api } from "../../src/lib/api";
import { isOnline } from "../../src/lib/network";
import { loadPostsCache, savePostsCache } from "../../src/lib/cache";
import { Post } from "../../src/types/post";
import LoadingState from "../../src/components/LoadingState";
import ErrorState from "../../src/components/ErrorState";
import OfflineBanner from "../../src/components/OfflineBanner";
import PostItem from "../../src/components/PostItem";

const LIMIT = 10;

export default function PostsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [offlineMsg, setOfflineMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchPage = useCallback(
    async (nextPage: number, mode: "initial" | "refresh" | "more") => {
      const online = await isOnline();

      if (!online) {
        const cached = await loadPostsCache();
        setPosts(cached.posts);
        setOfflineMsg("You are offline. Showing cached data.");
        setError(null);
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
        setHasMore(false);
        return;
      }

      try {
        setOfflineMsg(null);
        setError(null);

        const res = await api.get<Post[]>("/posts", {
          params: { _page: nextPage, _limit: LIMIT },
        });

        const incoming = res.data ?? [];

        if (mode === "more") {
          setPosts((prev) => {
            const merged = [...prev, ...incoming];
            savePostsCache(merged);
            return merged;
          });
        } else {
          setPosts(incoming);
          await savePostsCache(incoming);
        }

        setHasMore(incoming.length === LIMIT);
        setPage(nextPage);
      } catch (e: any) {
        setError("API failure / network issue. Please retry.");
        // fallback to cache if API fails
        const cached = await loadPostsCache();
        if (cached.posts.length) {
          setPosts(cached.posts);
          setOfflineMsg("API failed. Showing cached data.");
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchPage(1, "initial");
  }, [fetchPage]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPage(1, "refresh");
  };

  const loadMore = async () => {
    if (!hasMore || loadingMore || loading || refreshing) return;
    setLoadingMore(true);
    await fetchPage(page + 1, "more");
  };

  if (loading) {
    return (
      <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
        <LoadingState label="Fetching posts..." />
      </View>
    );
  }

  if (error && posts.length === 0) {
    return (
      <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
        <ErrorState title="Something went wrong" message={error} onRetry={() => fetchPage(1, "initial")} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
      {offlineMsg ? <OfflineBanner text={offlineMsg} /> : null}

      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <PostItem post={item} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListFooterComponent={
          loadingMore ? (
            <View style={{ paddingVertical: 14 }}>
              <Text style={{ textAlign: "center", color: "#64748B" }}>Loading more…</Text>
            </View>
          ) : !hasMore ? (
            <View style={{ paddingVertical: 14 }}>
              <Text style={{ textAlign: "center", color: "#64748B" }}>No more posts</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}
