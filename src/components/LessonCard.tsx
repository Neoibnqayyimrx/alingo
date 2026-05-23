import { useUserStore } from "@/store";
import type { Lesson } from "@/types";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type Props = {
  lesson: Lesson;
  index: number;
  onPress: (lesson: Lesson) => void;
};

const LESSON_META: Record<
  Lesson["type"],
  { emoji: string; color: string; bg: string; label: string }
> = {
  vocabulary: {
    emoji: "📖",
    color: "#58CC02",
    bg: "#E8F9D9",
    label: "Vocabulary",
  },
  quiz: {
    emoji: "⚡️",
    color: "#1CB0F6",
    bg: "#E5F6FE",
    label: "Quiz",
  },
  audio: {
    emoji: "🎧",
    color: "#FF9600",
    bg: "#FFF3E0",
    label: "Audio",
  },
  chat: {
    emoji: "💬",
    color: "#9B59B6",
    bg: "#F3E5F5",
    label: "AI Chat",
  },
  video: {
    emoji: "🎥",
    color: "#FF4B4B",
    bg: "#FFE5E5",
    label: "AI Video",
  },
};

const OFFSETS = [0, 60, 100, 60, 0, -60, -100, -60];

export function LessonCard({ lesson, index, onPress }: Props) {
  const { completedLessons } = useUserStore();
  const isCompleted = completedLessons.includes(lesson.id);
  const meta = LESSON_META[lesson.type];
  const offset = OFFSETS[index % OFFSETS.length];
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  function handlePressIn() {
    if (lesson.isLocked) return;
    scale.value = withSpring(0.92, { damping: 10, stiffness: 300 });
  }

  function handlePressOut() {
    scale.value = withSpring(1, { damping: 10, stiffness: 300 });
  }

  return (
    <View
      className="items-center"
      style={{ marginLeft: offset, marginBottom: 8 }}
    >
      {index > 0 && <View className="w-[2px] h-6 bg-[#E5E5E5] mb-2" />}

      <Pressable
        onPress={() => !lesson.isLocked && onPress(lesson)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={lesson.isLocked}
      >
        <Animated.View style={animatedStyle} className="items-center">
          {/* Lesson bubble */}
          <View
            className="w-20 h-20 rounded-full items-center justify-center mb-2"
            style={{
              backgroundColor: lesson.isLocked
                ? "#F7F7F7"
                : isCompleted
                  ? meta.color
                  : meta.bg,
              borderWidth: 3,
              borderColor: lesson.isLocked ? "#E5E5E5" : meta.color,
            }}
          >
            {lesson.isLocked ? (
              <Text className="text-3xl">🔒</Text>
            ) : (
              <Text className="text-3xl">
                {isCompleted ? "✅" : meta.emoji}
              </Text>
            )}
          </View>

          {/* Label */}
          <View
            className="px-3 py-1 rounded-full"
            style={{
              backgroundColor: lesson.isLocked ? "#F7F7F7" : meta.bg,
            }}
          >
            <Text
              className="text-xs font-bold text-center"
              style={{
                color: lesson.isLocked ? "#AFAFAF" : meta.color,
              }}
              numberOfLines={1}
            >
              {lesson.title}
            </Text>
          </View>

          {!lesson.isLocked && (
            <Text className="text-[11px] text-[#777777] mt-1">
              +{lesson.xpReward} XP
            </Text>
          )}
        </Animated.View>
      </Pressable>
    </View>
  );
}
