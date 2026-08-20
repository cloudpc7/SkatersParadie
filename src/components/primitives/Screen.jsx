import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmptyState } from "../states/EmptyState";
import { ErrorState } from "../states/ErrorState";
import { OfflineState } from "../states/OfflineState";

export function Screen({
  children,
  status = "ready",
  scroll = false,
  onRetry,
  emptyTitle,
  emptyBody,
  errorBody,
}) {
  let content = children;

  if (status === "empty") {
    content = <EmptyState title={emptyTitle} body={emptyBody} />;
  } else if (status === "error") {
    content = <ErrorState body={errorBody} onRetry={onRetry} />;
  } else if (status === "offline") {
    content = <OfflineState />;
  }

  const body = scroll ? (
    <ScrollView
      className="flex-1 bg-gray-100"
      contentContainerClassName="px-16 py-16"
      keyboardShouldPersistTaps="handled"
    >
      {content}
    </ScrollView>
  ) : (
    <View className="flex-1 bg-gray-100 px-16 py-16">{content}</View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-100" edges={["top", "left", "right"]}>
      {body}
    </SafeAreaView>
  );
}
