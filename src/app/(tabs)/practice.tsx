import { colors } from "@/constants";
import { lessons } from "@/data";
import { useLanguageStore, useUserStore } from "@/store";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

function PracticeCard({
  emoji,
  title,
  description,
  color,
  bg,
  onPress,
}: {
  emoji: string;
  title: string;
  description: string;
  color: string;
  bg: string;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        className="rounded-2xl p-5 mb-3 flex-row items-center gap-4"
        style={{ backgroundColor: bg, borderWidth: 1.5, borderColor: color }}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.97, { damping: 10 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 10 });
        }}
        activeOpacity={1}
      >
        <View
          className="w-14 h-14 rounded-2xl items-center justify-center"
          style={{ backgroundColor: color }}
        >
          <Text className="text-3xl">{emoji}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-base font-bold mb-1" style={{ color }}>
            {title}
          </Text>
          <Text className="text-xs text-[#777777]">{description}</Text>
        </View>
        <Text className="text-lg" style={{ color }}>
          ›
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function Practice() {
  const router = useRouter();
  const { completedLessons } = useUserStore();
  const { selectedLanguage } = useLanguageStore();
  const hasCompletedAny = completedLessons.length > 0;

  const vocabLessons = lessons.filter(
    (l) => l.type === "vocabulary" && !l.isLocked,
  );
  const quizLessons = lessons.filter((l) => l.type === "quiz" && !l.isLocked);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-5">
          <Text className="text-2xl font-extrabold text-[#3C3C3C]">
            Practice ⚡️
          </Text>
          <Text className="text-sm text-[#777777] mt-1">
            Sharpen your {selectedLanguage?.name ?? "language"} skills
          </Text>
        </View>

        {!hasCompletedAny ? (
          /* Empty state */
          <View className="flex-1 items-center justify-center px-6 py-16 gap-4">
            <Text className="text-6xl">📚</Text>
            <Text className="text-xl font-extrabold text-[#3C3C3C] text-center">
              No practice yet!
            </Text>
            <Text className="text-sm text-[#777777] text-center leading-5">
              Complete some lessons first to unlock practice modes.
            </Text>
            <TouchableOpacity
              className="bg-[#58CC02] rounded-2xl py-4 px-8 items-center mt-2"
              onPress={() => router.push("/(tabs)")}
              activeOpacity={0.85}
            >
              <Text className="text-white font-bold text-base">
                Start Learning
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Practice modes */
          <View className="px-5">
            <Text className="text-sm font-bold text-[#777777] uppercase tracking-wider mb-3">
              Practice Modes
            </Text>
            <PracticeCard
              emoji="📖"
              title="Vocabulary Review"
              description="Review words you've already learned"
              color="#58CC02"
              bg="#E8F9D9"
              onPress={() => router.push(`/lesson/${vocabLessons[0]?.id}`)}
            />
            <PracticeCard
              emoji="⚡️"
              title="Quick Quiz"
              description="Test your knowledge with rapid questions"
              color="#1CB0F6"
              bg="#E5F6FE"
              onPress={() => router.push(`/lesson/${quizLessons[0]?.id}`)}
            />
            <PracticeCard
              emoji="🎧"
              title="Listen & Repeat"
              description="Practice your pronunciation skills"
              color="#FF9600"
              bg="#FFF3E0"
              onPress={() => router.push("/lesson/lesson-5")}
            />
            <PracticeCard
              emoji="💬"
              title="Chat Practice"
              description="Converse with your AI tutor"
              color="#9B59B6"
              bg="#F3E5F5"
              onPress={() => router.push("/lesson/chat")}
            />

            {/* Stats */}
            <View className="mt-4 bg-[#F7F7F7] rounded-2xl p-4 gap-3">
              <Text className="text-sm font-bold text-[#3C3C3C]">
                Your Progress
              </Text>
              <View className="flex-row gap-3">
                <View className="flex-1 items-center">
                  <Text className="text-xl font-extrabold text-[#58CC02]">
                    {completedLessons.length}
                  </Text>
                  <Text className="text-xs text-[#777777]">Completed</Text>
                </View>
                <View className="flex-1 items-center">
                  <Text className="text-xl font-extrabold text-[#1CB0F6]">
                    {lessons.length - completedLessons.length}
                  </Text>
                  <Text className="text-xs text-[#777777]">Remaining</Text>
                </View>
                <View className="flex-1 items-center">
                  <Text className="text-xl font-extrabold text-[#FF9600]">
                    {Math.round(
                      (completedLessons.length / lessons.length) * 100,
                    )}
                    %
                  </Text>
                  <Text className="text-xs text-[#777777]">Complete</Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 32,
    flexGrow: 1,
  },
});
