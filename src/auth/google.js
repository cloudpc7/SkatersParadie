import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { Platform } from "react-native";
import { hasGoogleClientIds, publicConfig } from "../config/public";

WebBrowser.maybeCompleteAuthSession();

function pickClientId() {
  const { iosClientId, androidClientId, webClientId } = publicConfig.google;
  if (Platform.OS === "ios") return iosClientId || webClientId;
  if (Platform.OS === "android") return androidClientId || webClientId;
  return webClientId;
}

export async function signInWithGoogle() {
  if (!hasGoogleClientIds()) {
    throw new Error(
      "Google OAuth client IDs are not configured. Use phone + fake OTP for the $0 local path."
    );
  }

  const clientId = pickClientId();
  const redirectUri = AuthSession.makeRedirectUri({
    scheme: "skatersparadie",
    path: "oauth/google",
  });

  const request = new AuthSession.AuthRequest({
    clientId,
    redirectUri,
    scopes: ["openid", "profile", "email"],
    responseType: AuthSession.ResponseType.IdToken,
    usePKCE: false,
  });

  const discovery = {
    authorizationEndpoint: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenEndpoint: "https://oauth2.googleapis.com/token",
  };

  const result = await request.promptAsync(discovery);
  if (result.type !== "success") {
    throw new Error("Google sign-in was cancelled.");
  }

  const idToken = result.params.id_token || result.params.access_token;
  if (!idToken) {
    throw new Error("Google sign-in did not return a token.");
  }

  return {
    tokens: {
      accessToken: idToken,
      refreshToken: result.params.refresh_token || null,
      provider: "google",
    },
    user: {
      id: "google-user",
      handle: "skater",
      displayName: "Skater",
      provider: "google",
    },
  };
}
