import { useCallback } from "react";
import { Pressable, View } from "react-native";
import { useFocusEffect, router } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchFollowedAndSelfPage } from "../../../src/api/stubs";
import { Screen, Text } from "../../../src/components/primitives";
import { useOnline } from "../../../src/hooks/useOnline";
import {
  feedFailed,
  feedReceived,
  feedRequested,
} from "../../../src/store/slices/feedSlice";

export default function FeedScreen() {
  const dispatch = useDispatch();
  const feed = useSelector((state) => state.feed);
  const online = useOnline();

  const load = useCallback(() => {
    let cancelled = false;
    dispatch(feedRequested());
    fetchFollowedAndSelfPage()
      .then((page) => {
        if (!cancelled) dispatch(feedReceived(page));
      })
      .catch((error) => {
        if (!cancelled) dispatch(feedFailed(error.message));
      });
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      return load();
    }, [load])
  );

  const status =
    feed.status === "error"
      ? "error"
      : feed.status === "ready" && feed.items.length === 0
        ? "empty"
        : "ready";

  return (
    <Screen
      status={status}
      emptyTitle="No rides yet"
      emptyBody="Followed + self posts will load here when the feed API is wired. This first page is a stub."
      errorBody={feed.error}
      onRetry={load}
    >
      {online ? null : (
        <Text variant="muted">Offline — feed will refresh when you reconnect.</Text>
      )}
      <View className="gap-16">
        <Text variant="display">Feed</Text>
        {feed.items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(`/(main)/post/${item.id}`)}
            className="rounded-md bg-gray-200 p-16"
          >
            <Text variant="body">{item.body}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
