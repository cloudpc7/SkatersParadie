import { Text as RNText } from "react-native";

const VARIANTS = {
  display: "font-display text-display text-gray-900",
  title: "font-display text-title text-gray-900",
  body: "font-sans text-body text-gray-800",
  caption: "font-sans text-caption text-gray-600",
  muted: "font-sans text-caption text-gray-500",
  inverse: "font-sans text-body text-gray-100",
  primary: "font-sans-medium text-body text-primary-700",
};

export function Text({ variant = "body", children, className = "", ...rest }) {
  const tokenClass = VARIANTS[variant] ?? VARIANTS.body;
  return (
    <RNText className={`${tokenClass} ${className}`.trim()} {...rest}>
      {children}
    </RNText>
  );
}
