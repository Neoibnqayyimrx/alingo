import { colors } from "@/constants";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  xp: number;
  level: number;
  xpForNextLevel: number;
};

export function XPBar({ xp, level, xpForNextLevel }: Props) {
  const progress = Math.min(xp / xpForNextLevel, 1);

  return (
    <View className="gap-1.5">
      <View className="flex-row justify-between items-center">
        <Text className="text-sm font-bold text-[#3C3C3C]">Level {level}</Text>
        <Text className="text-xs font-semibold text-[#777777]">
          {xp} / {xpForNextLevel} XP
        </Text>
      </View>
      <View className="h-2.5 bg-[#E5E5E5] rounded-full overflow-hidden">
        {/* Dynamic width — must use StyleSheet */}
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 99,
  },
});
