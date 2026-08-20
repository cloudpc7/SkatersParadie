import { Redirect, Stack } from "expo-router";
import { useSelector } from "react-redux";

export default function AuthLayout() {
  const signedIn = useSelector((state) => state.auth.status === "signed_in");
  if (signedIn) {
    return <Redirect href="/(main)/(tabs)/feed" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
