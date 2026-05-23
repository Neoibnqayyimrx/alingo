import { colors } from "@/constants";
import { useLanguageStore, useUserStore } from "@/store";
import { getLevelFromXP } from "@/store/useUserStore";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ACHIEVEMENTS = [
  {
    id: "first_lesson",
    emoji: "🎯",
    title: "First Step",
    description: "Complete your first lesson",
    check: (completedLessons: string[]) => completedLessons.length >= 1,
  },
  {
    id: "three_lessons",
    emoji: "🔥",
    title: "On Fire",
    description: "Complete 3 lessons",
    check: (completedLessons: string[]) => completedLessons.length >= 3,
  },
  {
    id: "all_lessons",
    emoji: "🏆",
    title: "Champion",
    description: "Complete all lessons",
    check: (completedLessons: string[]) => completedLessons.length >= 8,
  },
  {
    id: "streak_3",
    emoji: "⚡️",
    title: "Consistent",
    description: "Maintain a 3 day streak",
    check: (_: string[], streak: number) => streak >= 3,
  },
  {
    id: "xp_50",
    emoji: "⭐",
    title: "XP Collector",
    description: "Earn 50 XP",
    check: (_: string[], __: number, xp: number) => xp >= 50,
  },
  {
    id: "xp_100",
    emoji: "💎",
    title: "Century",
    description: "Earn 100 XP",
    check: (_: string[], __: number, xp: number) => xp >= 100,
  },
];

export default function Profile() {
  const { signOut } = useAuth();
  const { user } = useUser();
  const { xp, streak, completedLessons, reset } = useUserStore();
  const { selectedLanguage, clearLanguage } = useLanguageStore();
  const { level, nextLevelXP, currentLevelXP, progress } = getLevelFromXP(xp);
  const [signingOut, setSigningOut] = useState(false);

  const avatarLetter =
    user?.fullName?.[0]?.toUpperCase() ??
    user?.emailAddresses?.[0]?.emailAddress?.[0]?.toUpperCase() ??
    "?";

  const displayName = user?.fullName ?? "Language Learner";
  const email = user?.emailAddresses?.[0]?.emailAddress ?? "";

  async function handleSignOut() {
    setSigningOut(true);
    try {
      reset();
      clearLanguage();
      await signOut();
    } finally {
      setSigningOut(false);
    }
  }

  function handleResetProgress() {
    Alert.alert(
      "Reset Progress",
      "This will clear all your XP, streak and completed lessons. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => reset(),
        },
      ],
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Text className="text-2xl font-extrabold text-[#3C3C3C]">
            Profile
          </Text>
        </View>

        {/* Avatar + Info */}
        <View className="items-center px-5 py-6 gap-3">
          <View className="w-24 h-24 rounded-full bg-[#E8F9D9] items-center justify-center">
            <Text className="text-4xl font-extrabold text-[#58CC02]">
              {avatarLetter}
            </Text>
          </View>
          <View className="items-center gap-1">
            <Text className="text-xl font-extrabold text-[#3C3C3C]">
              {displayName}
            </Text>
            <Text className="text-sm text-[#777777]">{email}</Text>
            {selectedLanguage && (
              <View className="flex-row items-center gap-1.5 bg-[#E8F9D9] px-3 py-1 rounded-full mt-1">
                <Text className="text-sm">{selectedLanguage.flag}</Text>
                <Text className="text-xs font-semibold text-[#46A302]">
                  Learning {selectedLanguage.name}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Stats row */}
        <View className="flex-row px-5 gap-3 mb-5">
          <View className="flex-1 bg-[#E8F9D9] rounded-2xl p-4 items-center gap-1">
            <Text className="text-2xl font-extrabold text-[#58CC02]">{xp}</Text>
            <Text className="text-xs text-[#777777]">Total XP</Text>
          </View>
          <View className="flex-1 bg-[#FFF3E0] rounded-2xl p-4 items-center gap-1">
            <Text className="text-2xl font-extrabold text-[#FF9600]">
              {streak} 🔥
            </Text>
            <Text className="text-xs text-[#777777]">Day Streak</Text>
          </View>
          <View className="flex-1 bg-[#E5F6FE] rounded-2xl p-4 items-center gap-1">
            <Text className="text-2xl font-extrabold text-[#1CB0F6]">
              {completedLessons.length}
            </Text>
            <Text className="text-xs text-[#777777]">Lessons</Text>
          </View>
        </View>

        {/* Level progress */}
        <View className="mx-5 bg-[#F7F7F7] rounded-2xl p-4 mb-5 gap-3">
          <View className="flex-row justify-between items-center">
            <Text className="text-base font-bold text-[#3C3C3C]">
              Level {level}
            </Text>
            <Text className="text-xs text-[#777777]">
              {xp - currentLevelXP} / {nextLevelXP - currentLevelXP} XP
            </Text>
          </View>
          <View className="h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
            <View
              style={[styles.progressFill, { width: `${progress * 100}%` }]}
            />
          </View>
          <Text className="text-xs text-[#777777]">
            {Math.round(nextLevelXP - xp)} XP to Level {level + 1}
          </Text>
        </View>

        {/* Achievements */}
        <View className="px-5 mb-5">
          <Text className="text-lg font-extrabold text-[#3C3C3C] mb-3">
            Achievements
          </Text>
          <View className="gap-3">
            {ACHIEVEMENTS.map((achievement) => {
              const unlocked = achievement.check(completedLessons, streak, xp);
              return (
                <View
                  key={achievement.id}
                  className="flex-row items-center gap-3 rounded-2xl p-4"
                  style={{
                    backgroundColor: unlocked
                      ? colors.primaryLight
                      : colors.surface,
                    borderWidth: 1.5,
                    borderColor: unlocked ? colors.primary : colors.border,
                  }}
                >
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center"
                    style={{
                      backgroundColor: unlocked
                        ? colors.primary
                        : colors.border,
                    }}
                  >
                    <Text className="text-2xl">
                      {unlocked ? achievement.emoji : "🔒"}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text
                      className="text-sm font-bold"
                      style={{
                        color: unlocked
                          ? colors.primaryDark
                          : colors.textSecondary,
                      }}
                    >
                      {achievement.title}
                    </Text>
                    <Text className="text-xs text-[#777777]">
                      {achievement.description}
                    </Text>
                  </View>
                  {unlocked && <Text className="text-lg">✅</Text>}
                </View>
              );
            })}
          </View>
        </View>

        {/* Actions */}
        <View className="px-5 gap-3 mb-6">
          <TouchableOpacity
            className="border-[1.5px] border-[#E5E5E5] rounded-2xl py-4 items-center"
            onPress={handleResetProgress}
            activeOpacity={0.7}
          >
            <Text className="text-sm font-semibold text-[#777777]">
              Reset Progress
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="border-[1.5px] border-[#FF4B4B] rounded-2xl py-4 items-center"
            onPress={handleSignOut}
            disabled={signingOut}
            activeOpacity={0.7}
          >
            <Text className="text-base font-bold text-[#FF4B4B]">
              {signingOut ? "Signing out..." : "Sign Out"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 32,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 99,
  },
});
