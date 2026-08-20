import { View } from "react-native";
import { Icon } from "../primitives/Icon";
import { Text } from "../primitives/Text";

export function EmptyState({
  title = "Nothing here yet",
  body = "When posts from you and people you follow land, they will show up here.",
}) {
  return (
    <View className="items-center gap-16 px-24 py-64">
      <Icon name="empty" size="lg" tone="muted" />
      <Text variant="title">{title}</Text>
      <Text variant="muted">{body}</Text>
    </View>
  );
}
