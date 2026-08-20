import { useCallback } from "react";
import { View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { useDispatch, useSelector, useStore } from "react-redux";
import { fetchMeStub } from "../../../src/api/stubs";
import { signOutEverywhere } from "../../../src/auth/signOut";
import { Button, Screen, Text } from "../../../src/components/primitives";
import { writeProfileSnapshot } from "../../../src/storage/secure";
import {
  profileFailed,
  profileReceived,
  profileRequested,
} from "../../../src/store/slices/profileSlice";

export default function ProfileScreen() {
  const store = useStore();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const profile = useSelector((state) => state.profile);

  const loadMe = useCallback(() => {
    if (!user) return undefined;
    let cancelled = false;
    dispatch(profileRequested());
    fetchMeStub(user)
      .then((me) => {
        if (cancelled) return;
        writeProfileSnapshot(me);
        dispatch(profileReceived(me));
      })
      .catch((error) => {
        if (!cancelled) dispatch(profileFailed(error.message));
      });
    return () => {
      cancelled = true;
    };
  }, [dispatch, user]);

  useFocusEffect(
    useCallback(() => {
      return loadMe();
    }, [loadMe])
  );

  const me = profile.me;
  const status = profile.status === "error" && !me ? "error" : "ready";

  return (
    <Screen status={status} errorBody={profile.error} onRetry={loadMe}>
      <View className="gap-24">
        <Text variant="display">Profile</Text>
        <View className="gap-8 rounded-md bg-gray-200 p-16">
          <Text variant="title">{me?.displayName || user?.displayName}</Text>
          <Text variant="muted">@{me?.handle || user?.handle}</Text>
          <Text variant="body">{me?.bio || "Cached profile paints first."}</Text>
          <Text variant="caption">
            {me?.followerCount ?? 0} followers · {me?.followingCount ?? 0}{" "}
            following
          </Text>
          <Text variant="muted">
            Source: {profile.source || "session"} · me() runs on this tab only
          </Text>
        </View>
        <Button
          variant="secondary"
          onPress={() => router.push(`/(main)/user/${user?.id}`)}
        >
          Open public profile
        </Button>
        <Button
          variant="ghost"
          onPress={() => {
            signOutEverywhere(store);
            router.replace("/(auth)/sign-in");
          }}
        >
          Sign out
        </Button>
      </View>
    </Screen>
  );
}
