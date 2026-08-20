import { Redirect, Stack } from "expo-router";
import { View } from "react-native";
import { useSelector } from "react-redux";
import { OfflineState } from "../../src/components/states/OfflineState";
import { useOnline } from "../../src/hooks/useOnline";

export default function MainLayout() {
  const signedIn = useSelector((state) => state.auth.status === "signed_in");
  const online = useOnline();

  if (!signedIn) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <View className="flex-1 bg-gray-100">
      {online ? null : <OfflineState compact />}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="post/[id]" options={{ headerShown: true, title: "Post" }} />
        <Stack.Screen name="user/[id]/index" options={{ headerShown: true, title: "Skater" }} />
        <Stack.Screen
          name="user/[id]/followers"
          options={{ headerShown: true, title: "Followers" }}
        />
        <Stack.Screen
          name="user/[id]/following"
          options={{ headerShown: true, title: "Following" }}
        />
      </Stack>
    </View>
  );
}
