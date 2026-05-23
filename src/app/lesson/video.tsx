import { colors } from "@/constants";
import { useLanguageStore, useUserStore } from "@/store";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const VIDEO_XP = 30;
const LESSON_DURATION = 5; // seconds for demo

function CompleteScreen({
  alreadyCompleted,
  onContinue,
}: {
  alreadyCompleted: boolean;
  onContinue: () => void;
}) {
  return (
    <View className="flex-1 items-center justify-center px-6 gap-6">
      <Text className="text-8xl">🎉</Text>
      <Text className="text-3xl font-extrabold text-[#3C3C3C] text-center">
        Video Lesson Complete!
      </Text>
      <Text className="text-base text-[#777777] text-center">
        Great job practicing with your AI video teacher!
      </Text>
      <View className="bg-[#E8F9D9] rounded-2xl px-8 py-5 items-center gap-1">
        <Text className="text-4xl font-extrabold text-[#58CC02]">
          +{alreadyCompleted ? 0 : VIDEO_XP}
        </Text>
        <Text className="text-sm font-semibold text-[#46A302]">XP earned</Text>
      </View>
      <TouchableOpacity
        className="bg-[#58CC02] rounded-2xl py-4 px-12 items-center"
        onPress={onContinue}
        activeOpacity={0.85}
      >
        <Text className="text-white text-base font-bold">Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function VideoLesson() {
  const router = useRouter();
  const { addXP, completeLesson, completedLessons } = useUserStore();
  const { selectedLanguage } = useLanguageStore();
  const [sessionDone, setSessionDone] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [timeLeft, setTimeLeft] = useState(LESSON_DURATION);
  const isCompleted = completedLessons.includes("lesson-8");

  // Simulate connection delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnecting(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate lesson countdown
  useEffect(() => {
    if (isConnecting) return;

    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isConnecting]);

  function handleEnd() {
    if (!isCompleted) {
      addXP(VIDEO_XP);
      completeLesson("lesson-8");
    }
    setSessionDone(true);
  }

  function handleContinue() {
    router.back();
  }

  if (sessionDone) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <CompleteScreen
          alreadyCompleted={isCompleted}
          onContinue={handleContinue}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1a1a2e" }}>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-2 pb-3 gap-3">
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-2xl text-white">✕</Text>
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-base font-bold text-white">
            AI Video Teacher
          </Text>
          <Text className="text-xs text-[#58CC02]">
            {selectedLanguage?.flag} {selectedLanguage?.name} • Live
          </Text>
        </View>
        <View className="bg-[#FFF3E0] px-3 py-1 rounded-full">
          <Text className="text-xs font-bold text-[#FF9600]">
            +{VIDEO_XP} XP
          </Text>
        </View>
      </View>

      {isConnecting ? (
        /* Connecting state */
        <View className="flex-1 items-center justify-center gap-4">
          <ActivityIndicator size="large" color={colors.primary} />
          <Text className="text-white text-sm">
            Connecting to AI teacher...
          </Text>
        </View>
      ) : (
        /* Active lesson */
        <View className="flex-1">
          {/* Video area */}
          <View className="flex-1 items-center justify-center gap-6">
            <View className="w-36 h-36 rounded-full bg-[#E8F9D9] items-center justify-center">
              <Text className="text-7xl">🤖</Text>
            </View>
            <Text className="text-white text-xl font-bold">
              AI Language Teacher
            </Text>
            <Text className="text-[#AFAFAF] text-sm text-center px-8">
              Your AI teacher is speaking in{" "}
              {selectedLanguage?.name ?? "your target language"}. Listen
              carefully and repeat!
            </Text>

            {/* Pulse animation dots */}
            <View className="flex-row gap-2 mt-2">
              <View className="w-3 h-3 rounded-full bg-[#58CC02]" />
              <View className="w-3 h-3 rounded-full bg-[#58CC02] opacity-60" />
              <View className="w-3 h-3 rounded-full bg-[#58CC02] opacity-30" />
            </View>

            {/* Timer */}
            <View className="bg-white/10 rounded-2xl px-6 py-3 mt-2">
              <Text className="text-white text-center text-sm font-semibold">
                {timeLeft > 0
                  ? `Lesson ends in ${timeLeft}s`
                  : "Lesson complete!"}
              </Text>
            </View>
          </View>

          {/* Controls */}
          <View className="px-5 pb-6 pt-4 gap-4" style={styles.controls}>
            {/* Mic + Camera row */}
            <View className="flex-row justify-center gap-4">
              <View className="w-14 h-14 rounded-full bg-white/10 items-center justify-center">
                <Text className="text-2xl">🎤</Text>
              </View>
              <View className="w-14 h-14 rounded-full bg-white/10 items-center justify-center">
                <Text className="text-2xl">📸</Text>
              </View>
            </View>

            {/* End button */}
            <TouchableOpacity
              className="bg-[#FF4B4B] rounded-2xl py-4 items-center"
              onPress={handleEnd}
              activeOpacity={0.85}
            >
              <Text className="text-white text-base font-bold">
                {timeLeft === 0 ? "Complete Lesson" : "End Lesson Early"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  controls: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
});
