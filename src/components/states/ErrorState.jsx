import { View } from "react-native";
import { Button } from "../primitives/Button";
import { Icon } from "../primitives/Icon";
import { Text } from "../primitives/Text";

export function ErrorState({
  title = "Could not load",
  body = "Something went wrong. Try again.",
  onRetry,
}) {
  return (
    <View className="items-center gap-16 px-24 py-64">
      <Icon name="alert" size="lg" tone="default" />
      <Text variant="title">{title}</Text>
      <Text variant="muted">{body}</Text>
      {onRetry ? (
        <Button variant="secondary" onPress={onRetry}>
          Try again
        </Button>
      ) : null}
    </View>
  );
}
