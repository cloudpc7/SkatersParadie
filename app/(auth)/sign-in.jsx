import { useState } from "react";
import { Platform, View } from "react-native";
import { useDispatch, useSelector, useStore } from "react-redux";
import { router } from "expo-router";
import { signInWithApple } from "../../src/auth/apple";
import { persistLoginAndPaint } from "../../src/auth/completeLogin";
import { signInWithGoogle } from "../../src/auth/google";
import { requestFakeOtp, verifyFakeOtp } from "../../src/auth/phone";
import { Button, Screen, Text, TextField } from "../../src/components/primitives";
import { hasGoogleClientIds } from "../../src/config/public";
import { authFailed, clearAuthError } from "../../src/store/slices/authSlice";

export default function SignInScreen() {
  const store = useStore();
  const dispatch = useDispatch();
  const authError = useSelector((state) => state.auth.error);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpHint, setOtpHint] = useState("");
  const [busy, setBusy] = useState(false);

  async function finish(result) {
    persistLoginAndPaint(store, result);
    router.replace("/(main)/(tabs)/feed");
  }

  async function onGoogle() {
    dispatch(clearAuthError());
    setBusy(true);
    try {
      await finish(await signInWithGoogle());
    } catch (error) {
      dispatch(authFailed(error.message));
    } finally {
      setBusy(false);
    }
  }

  async function onApple() {
    dispatch(clearAuthError());
    setBusy(true);
    try {
      await finish(await signInWithApple());
    } catch (error) {
      dispatch(authFailed(error.message));
    } finally {
      setBusy(false);
    }
  }

  async function onSendOtp() {
    dispatch(clearAuthError());
    try {
      const result = requestFakeOtp(phone);
      setOtpHint(`Dev code ${result.hint} — local only, no SMS.`);
    } catch (error) {
      dispatch(authFailed(error.message));
    }
  }

  async function onVerifyOtp() {
    dispatch(clearAuthError());
    setBusy(true);
    try {
      await finish(verifyFakeOtp(phone, otp));
    } catch (error) {
      dispatch(authFailed(error.message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen scroll>
      <View className="gap-24">
        <View className="gap-8 pt-32">
          <Text variant="display">SkatersParadise</Text>
          <Text variant="muted">
            Skateboard social. Sign in, then land on your feed. Tokens stay in
            encrypted MMKV only.
          </Text>
        </View>

        <View className="gap-16">
          <Button
            variant="secondary"
            disabled={busy || !hasGoogleClientIds()}
            onPress={onGoogle}
          >
            Continue with Google
          </Button>
          {!hasGoogleClientIds() ? (
            <Text variant="muted">
              Google OAuth client IDs are unset. Use phone + fake OTP locally.
            </Text>
          ) : null}

          <Button
            variant="inverse"
            disabled={busy || Platform.OS !== "ios"}
            onPress={onApple}
          >
            Continue with Apple
          </Button>
          {Platform.OS !== "ios" ? (
            <Text variant="muted">
              Apple Sign In runs on iOS (Team ID X3S2PVP956). No App IDs created
              here.
            </Text>
          ) : null}
        </View>

        <View className="gap-16">
          <Text variant="title">Phone</Text>
          <TextField
            label="Phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="5551234567"
            hint="Fake OTP only. No SNS, Pinpoint, Cognito SMS, or carrier send."
          />
          <Button variant="secondary" disabled={busy} onPress={onSendOtp}>
            Send fake code
          </Button>
          <TextField
            label="One-time code"
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
            placeholder="000000"
            hint={otpHint}
          />
          <Button variant="primary" disabled={busy} onPress={onVerifyOtp}>
            Verify and enter
          </Button>
        </View>

        {authError ? <Text variant="caption">{authError}</Text> : null}
      </View>
    </Screen>
  );
}
