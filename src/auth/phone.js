const DEV_OTP = "000000";
const challenges = new Map();

function normalizePhone(phone) {
  return String(phone || "").replace(/\s+/g, "");
}

export function requestFakeOtp(phone) {
  const normalized = normalizePhone(phone);
  if (normalized.length < 8) {
    throw new Error("Enter a phone number with at least 8 digits.");
  }

  challenges.set(normalized, {
    code: DEV_OTP,
    expiresAt: Date.now() + 10 * 60 * 1000,
  });

  return {
    sent: true,
    channel: "local-dev",
    hint: DEV_OTP,
  };
}

export function verifyFakeOtp(phone, code) {
  const normalized = normalizePhone(phone);
  const challenge = challenges.get(normalized);

  if (!challenge || Date.now() > challenge.expiresAt) {
    throw new Error("Code expired. Request a new one.");
  }

  if (String(code) !== challenge.code) {
    throw new Error("Invalid code.");
  }

  challenges.delete(normalized);

  return {
    tokens: {
      accessToken: `dev-phone-${normalized}`,
      refreshToken: null,
      provider: "phone",
    },
    user: {
      id: `phone:${normalized}`,
      handle: `skater${normalized.slice(-4)}`,
      displayName: "Skater",
      provider: "phone",
    },
  };
}
