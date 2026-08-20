import { useEffect, useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { fetchPostStub } from "../../../src/api/stubs";
import { Screen, Text } from "../../../src/components/primitives";

export default function PostScreen() {
  const { id } = useLocalSearchParams();
  const [status, setStatus] = useState("ready");
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchPostStub(id)
      .then((item) => {
        if (cancelled) return;
        setPost(item);
        setError(null);
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <Screen status={status} errorBody={error}>
      <View className="gap-16">
        <Text variant="title">Post {id}</Text>
        <Text variant="body">{post?.body}</Text>
        <Text variant="muted">@{post?.authorHandle}</Text>
      </View>
    </Screen>
  );
}
