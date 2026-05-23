import { Tabs } from "expo-router";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type TabIconProps = {
  emoji: string;
  label: string;
  focused: boolean;
};

function TabIcon({ emoji, label, focused }: TabIconProps) {
  return (
    <View className="items-center justify-center w-[72px] gap-1">
      <View
        className={`w-12 h-[30px] rounded-[10px] items-center justify-center ${
          focused ? "bg-[#E8F9D9]" : ""
        }`}
      >
        <Text className="text-xl">{emoji}</Text>
      </View>
      <Text
        numberOfLines={1}
        className={`text-[11px] font-semibold text-center ${
          focused ? "text-[#58CC02]" : "text-[#AFAFAF]"
        }`}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        // tabBarStyle must use plain object — passed as Tabs prop, not a RN component
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1.5,
          borderTopColor: "#E5E5E5",
          height: 72 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 10,
          paddingHorizontal: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" label="Learn" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="practice"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="⚡️" label="Practice" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="leaderboard"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏆" label="Ranks" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👤" label="Profile" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
