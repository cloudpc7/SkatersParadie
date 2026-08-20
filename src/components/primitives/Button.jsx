import { Pressable } from "react-native";
import { Text } from "./Text";

const VARIANTS = {
  primary: "bg-primary-600",
  secondary: "bg-gray-200",
  ghost: "bg-transparent",
  inverse: "bg-gray-900",
};

const TEXT_VARIANTS = {
  primary: "inverse",
  secondary: "body",
  ghost: "primary",
  inverse: "inverse",
};

const SIZES = {
  sm: "px-16 py-8",
  md: "px-24 py-16",
  lg: "px-32 py-16",
};

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  onPress,
  children,
  className = "",
}) {
  const variantClass = VARIANTS[variant] ?? VARIANTS.primary;
  const sizeClass = SIZES[size] ?? SIZES.md;
  const textVariant = TEXT_VARIANTS[variant] ?? "inverse";

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      className={`items-center rounded-md ${variantClass} ${sizeClass} ${
        disabled ? "opacity-50" : ""
      } ${className}`.trim()}
    >
      <Text variant={textVariant}>{children}</Text>
    </Pressable>
  );
}
