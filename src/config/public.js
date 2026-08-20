import Constants from "expo-constants";

const extra = Constants.expoConfig?.extra ?? {};

// Firebase project id (config extra / comment only): skatersparadie
// Firebase account: dropingcode
// Do not download or commit google-services.json / GoogleService-Info.plist.
// Apple Team ID fact: X3S2PVP956. Do not create App IDs or SIWA keys.

export const publicConfig = {
  firebaseProjectId: extra.firebaseProjectId ?? "skatersparadie",
  firebaseAccount: extra.firebaseAccount ?? "dropingcode",
  appleTeamId: extra.appleTeamId ?? "X3S2PVP956",
  google: {
    iosClientId:
      process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || extra.googleIosClientId || "",
    androidClientId:
      process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ||
      extra.googleAndroidClientId ||
      "",
    webClientId:
      process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || extra.googleWebClientId || "",
  },
};

export function hasGoogleClientIds() {
  const { iosClientId, androidClientId, webClientId } = publicConfig.google;
  return Boolean(iosClientId || androidClientId || webClientId);
}
