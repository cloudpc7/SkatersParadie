import * as AppleAuthentication from "expo-apple-authentication";
import { Platform } from "react-native";

export async function signInWithApple() {
  if (Platform.OS !== "ios") {
    throw new Error("Apple Sign In is available on iOS only.");
  }

  const available = await AppleAuthentication.isAvailableAsync();
  if (!available) {
    throw new Error("Apple Sign In is not available on this device.");
  }

  const credential = await AppleAuthentication.signInAsync({
    requestedScopes: [
      AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      AppleAuthentication.AppleAuthenticationScope.EMAIL,
    ],
  });

  if (!credential.identityToken) {
    throw new Error("Apple Sign In did not return an identity token.");
  }

  const givenName = credential.fullName?.givenName;

  return {
    tokens: {
      accessToken: credential.identityToken,
      refreshToken: credential.authorizationCode || null,
      provider: "apple",
    },
    user: {
      id: credential.user,
      handle: "skater",
      displayName: givenName || "Skater",
      provider: "apple",
    },
  };
}
