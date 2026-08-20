import { Tabs } from "expo-router";
import { Icon } from "../../../src/components/primitives";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#0D9488",
        tabBarInactiveTintColor: "#7B8794",
        tabBarStyle: { backgroundColor: "#F5F7FA" },
      }}
    >
      <Tabs.Screen
        name="feed"
        options={{
          title: "Feed",
          tabBarIcon: ({ focused }) => (
            <Icon name="feed" size="md" tone={focused ? "primary" : "muted"} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <Icon name="profile" size="md" tone={focused ? "primary" : "muted"} />
          ),
        }}
      />
    </Tabs>
  );
}
