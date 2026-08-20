# SkatersParadie

Working title **SkatersParadise**. Package / repo spelling is **SkatersParadie**.

Cloud Drop Designs skateboard social app (auth, feed, profile, social only). No shop, vendor, or auto surfaces.

This is an Expo **development client** app. **Do not open it in Expo Go.**

## Stack

- Expo SDK 57, JSX only (no TypeScript)
- `expo-dev-client` + Expo Router
- NativeWind 4.x + Tailwind 3.x (`global.css` owns color + font tokens)
- `react-native-reanimated` + `react-native-gesture-handler`
- `lucide-react-native` + `react-native-svg`
- Redux Toolkit slices: `auth`, `profile`, `feed`, `social`
- Encrypted `react-native-mmkv` for session tokens and the last profile snapshot

Android / iOS application id: `com.clouddropdesigns.skatersparadie`

Firebase project id (config extra / comment only): `skatersparadie` (account `dropingcode`). Do not add `google-services.json` or `GoogleService-Info.plist`.

Apple Team ID fact: `X3S2PVP956`. Do not create App IDs or Sign in with Apple keys from this repo.

## Run with expo-dev-client (not Expo Go)

You need a local Android/iOS toolchain. The JS bundle is not enough for MMKV, Google/Apple native modules, or the dev client.

```bash
npm install
npx expo install
npx expo config --type public
```

Create a native dev client, then start Metro against that binary:

```bash
npx expo prebuild
npx expo run:android
# or
npx expo run:ios
```

`expo run:*` compiles the native app with `expo-dev-client` and launches it. Later JS-only sessions:

```bash
npm start
# same as: npx expo start --dev-client
```

Scan the QR code with the **SkatersParadise / SkatersParadie development build**, not Expo Go.

Do not run a paid EAS cloud build unless you already have a free quota you intend to use. Prefer local `expo run:*`, `npx expo export`, and `npx expo config --type public`. This repo does not submit to any store.

## Local sign-in ($0)

Phone + **fake OTP** is the local path. It never sends SMS (no SNS, Pinpoint, Cognito MFA, or carrier).

1. Enter any phone number with at least 8 digits.
2. Tap **Send fake code**.
3. Enter `000000`.
4. You land on Feed. Tokens + a thin user are written to **encrypted MMKV only**. Redux never holds tokens. Login does **not** call `me`.

Google OAuth and Apple Sign In buttons are wired as stubs. They need public client IDs / a real iOS device. Copy `.env.example` if you add OAuth client IDs later. Never paste Firebase or Google secret JSON keys.

## Session / load

- Cold start reads encrypted MMKV first. No session → auth. Session → paint the signed-in shell from cache.
- Feed fetches the first followed+self page when the Feed tab opens (stub may be empty).
- Profile paints the last MMKV snapshot, then fires the `me` stub when the Profile tab is focused — not at login, not when switching away from Feed.

## Verify without a device

```bash
npx expo lint
npx expo config --type public
npx expo export --platform android --output-dir dist
```
