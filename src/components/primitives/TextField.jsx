import { TextInput, View } from "react-native";
import { Text } from "./Text";

const TONES = {
  default: "border-gray-300 bg-gray-100 text-gray-900",
  error: "border-gray-800 bg-gray-100 text-gray-900",
};

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "none",
  secureTextEntry = false,
  tone = "default",
  hint,
  error,
  editable = true,
}) {
  const fieldTone = error ? "error" : tone;
  const toneClass = TONES[fieldTone] ?? TONES.default;

  return (
    <View className="gap-8">
      {label ? <Text variant="caption">{label}</Text> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9AA5B1"
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        secureTextEntry={secureTextEntry}
        editable={editable}
        className={`rounded-md border px-16 py-16 font-sans text-body ${toneClass}`}
      />
      {error ? <Text variant="caption">{error}</Text> : null}
      {!error && hint ? <Text variant="muted">{hint}</Text> : null}
    </View>
  );
}
