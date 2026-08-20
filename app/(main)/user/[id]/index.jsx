import { useEffect, useState } from "react";
import { View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { fetchUserStub } from "../../../../src/api/stubs";
import { Button, Screen, Text } from "../../../../src/components/primitives";

export default function UserScreen() {
  const { id } = useLocalSearchParams();
  const [status, setStatus] = useState("ready");
  const [person, setPerson] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchUserStub(id)
      .then((item) => {
        if (!cancelled) setPerson(item);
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
      <View className="gap-24">
        <View className="gap-8">
          <Text variant="title">{person?.displayName || "Skater"}</Text>
          <Text variant="muted">@{person?.handle}</Text>
          <Text variant="body">{person?.bio}</Text>
        </View>
        <Button
          variant="secondary"
          onPress={() => router.push(`/(main)/user/${id}/followers`)}
        >
          Followers
        </Button>
        <Button
          variant="secondary"
          onPress={() => router.push(`/(main)/user/${id}/following`)}
        >
          Following
        </Button>
      </View>
    </Screen>
  );
}
