import { View } from "react-native";
import { Icon } from "../primitives/Icon";
import { Text } from "../primitives/Text";

export function OfflineState({
  compact = false,
  title = "You are offline",
  body = "Showing cached content. Connect to refresh.",
}) {
  if (compact) {
    return (
      <View className="flex-row items-center gap-8 bg-gray-200 px-16 py-8">
        <Icon name="offline" size="sm" tone="default" />
        <Text variant="caption">{title}</Text>
      </View>
    );
  }

  return (
    <View className="items-center gap-16 px-24 py-64">
      <Icon name="offline" size="lg" tone="muted" />
      <Text variant="title">{title}</Text>
      <Text variant="muted">{body}</Text>
    </View>
  );
}
