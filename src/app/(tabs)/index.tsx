import {
  HomeHeaderSkeleton,
  LessonCard,
  LessonCardSkeleton,
  XPBar,
} from "@/components";
import { colors } from "@/constants";
import { lessons } from "@/data";
import { useLanguageStore, useUserStore } from "@/store";
import type { Lesson } from "@/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function getLevel(xp: number) {
  const level = Math.floor(xp / 100) + 1;
  const xpForNextLevel = level * 100;
  return { level, xpForNextLevel };
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const { xp, streak, checkAndUpdateStreak } = useUserStore();
  const { selectedLanguage } = useLanguageStore();
  const { level, xpForNextLevel } = getLevel(xp);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAndUpdateStreak();
    // Simulate brief loading for smooth entrance
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  function handleLessonPress(lesson: Lesson) {
    if (lesson.type === "chat") {
      router.push("/lesson/chat");
    } else if (lesson.type === "video") {
      router.push("/lesson/video");
    } else {
      router.push(`/lesson/${lesson.id}`);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {isLoading ? (
          <>
            <HomeHeaderSkeleton />
            <View className="pt-6 px-5">
              <View className="h-6 w-32 bg-[#E5E5E5] rounded-lg mb-6" />
              <View className="items-center gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <LessonCardSkeleton key={i} />
                ))}
              </View>
            </View>
          </>
        ) : (
          <>
            {/* Header */}
            <View className="px-5 pt-4 pb-5 border-b border-[#E5E5E5] gap-4">
              <View className="flex-row items-center justify-between">
                <View className="gap-1.5">
                  <Text className="text-2xl font-extrabold text-[#3C3C3C]">
                    {getGreeting()} 👋
                  </Text>
                  {selectedLanguage && (
                    <View className="flex-row items-center gap-1.5 bg-[#E8F9D9] px-3 py-1 rounded-full self-start">
                      <Text className="text-sm">{selectedLanguage.flag}</Text>
                      <Text className="text-xs font-semibold text-[#46A302]">
                        {selectedLanguage.name}
                      </Text>
                    </View>
                  )}
                </View>
                <View className="items-center justify-center bg-[#FFF3E0] rounded-2xl px-4 py-2.5 gap-0.5">
                  <Text className="text-2xl">🔥</Text>
                  <Text className="text-sm font-extrabold text-[#FF9600]">
                    {streak}
                  </Text>
                </View>
              </View>
              <XPBar xp={xp} level={level} xpForNextLevel={xpForNextLevel} />
            </View>

            {/* Lesson map */}
            <View className="pt-6 pb-10">
              <Text className="text-lg font-extrabold text-[#3C3C3C] px-5 mb-6">
                Your Journey 🗺️
              </Text>
              <View className="items-center">
                {lessons.map((lesson, index) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    index={index}
                    onPress={handleLessonPress}
                  />
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 32,
  },
});
