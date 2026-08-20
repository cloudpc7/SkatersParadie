import { Redirect } from "expo-router";
import { useSelector } from "react-redux";

export default function Index() {
  const signedIn = useSelector((state) => state.auth.status === "signed_in");
  if (!signedIn) {
    return <Redirect href="/(auth)/sign-in" />;
  }
  return <Redirect href="/(main)/(tabs)/feed" />;
}
