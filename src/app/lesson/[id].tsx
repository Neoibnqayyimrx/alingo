import { colors } from "@/constants";
import { lessons } from "@/data";
import { useLessonStore, useUserStore } from "@/store";
import type { VocabCard } from "@/types";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Vocab Step
function VocabStep({
  card,
  onNext,
  isLast,
}: {
  card: VocabCard;
  onNext: () => void;
  isLast: boolean;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <View className="flex-1 px-5 justify-center gap-6">
      <TouchableOpacity
        onPress={() => setFlipped(!flipped)}
        activeOpacity={0.85}
      >
        <View
          className="rounded-3xl items-center justify-center py-16 px-6 gap-4"
          style={{
            backgroundColor: flipped ? colors.primaryLight : colors.surface,
            borderWidth: 2,
            borderColor: flipped ? colors.primary : colors.border,
            minHeight: 260,
          }}
        >
          <Text className="text-7xl">{card.emoji}</Text>
          <Text
            className="text-4xl font-extrabold text-center"
            style={{ color: flipped ? colors.primaryDark : colors.textPrimary }}
          >
            {flipped ? card.translation : card.word}
          </Text>
          {!flipped && card.pronunciation && (
            <Text className="text-base text-[#777777] text-center">
              /{card.pronunciation}/
            </Text>
          )}
          <Text className="text-xs text-[#AFAFAF] mt-2">
            {flipped ? "Translation" : "Tap to reveal translation"}
          </Text>
        </View>
      </TouchableOpacity>

      {!flipped && (
        <View className="items-center">
          <Text className="text-sm text-[#AFAFAF]">
            Tap the card to flip it
          </Text>
        </View>
      )}

      {flipped && (
        <TouchableOpacity
          className="bg-[#58CC02] rounded-2xl py-4 items-center"
          onPress={onNext}
          activeOpacity={0.85}
        >
          <Text className="text-white text-base font-bold">
            {isLast ? "Finish Lesson" : "Next Word"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Quiz Step
function QuizStep({
  question,
  options,
  correctIndex,
  onNext,
  isLast,
}: {
  question: string;
  options: string[];
  correctIndex: number;
  onNext: (correct: boolean) => void;
  isLast: boolean;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const isCorrect = selected === correctIndex;

  function handleSelect(index: number) {
    if (selected !== null) return;
    setSelected(index);
  }

  function getOptionStyle(index: number) {
    if (selected === null) return "border-[#E5E5E5] bg-white";
    if (index === correctIndex) return "border-[#58CC02] bg-[#E8F9D9]";
    if (index === selected) return "border-[#FF4B4B] bg-[#FFE5E5]";
    return "border-[#E5E5E5] bg-white opacity-50";
  }

  function getOptionTextStyle(index: number) {
    if (selected === null) return "text-[#3C3C3C]";
    if (index === correctIndex) return "text-[#46A302]";
    if (index === selected) return "text-[#FF4B4B]";
    return "text-[#3C3C3C]";
  }

  return (
    <View className="flex-1 px-5 justify-center gap-5">
      <View className="items-center gap-2 mb-2">
        <Text className="text-xl font-extrabold text-[#3C3C3C] text-center leading-7">
          {question}
        </Text>
      </View>

      <View className="gap-3">
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            className={`border-2 rounded-2xl py-4 px-5 flex-row items-center gap-3 ${getOptionStyle(index)}`}
            onPress={() => handleSelect(index)}
            activeOpacity={0.7}
          >
            <View
              className="w-8 h-8 rounded-full items-center justify-center"
              style={{
                backgroundColor:
                  selected === null
                    ? colors.surface
                    : index === correctIndex
                      ? colors.primary
                      : index === selected
                        ? colors.danger
                        : colors.surface,
              }}
            >
              <Text className="text-sm font-bold text-white">
                {["A", "B", "C", "D"][index]}
              </Text>
            </View>
            <Text
              className={`text-base font-semibold flex-1 ${getOptionTextStyle(index)}`}
            >
              {option}
            </Text>
            {selected !== null && index === correctIndex && (
              <Text className="text-lg">✅</Text>
            )}
            {selected !== null &&
              index === selected &&
              index !== correctIndex && <Text className="text-lg">❌</Text>}
          </TouchableOpacity>
        ))}
      </View>

      {selected !== null && (
        <View className="gap-3">
          <View
            className="rounded-2xl py-3 px-4 items-center"
            style={{
              backgroundColor: isCorrect ? colors.primaryLight : "#FFE5E5",
            }}
          >
            <Text
              className="text-base font-bold"
              style={{ color: isCorrect ? colors.primaryDark : colors.danger }}
            >
              {isCorrect ? "🎉 Correct!" : "❌ Not quite — keep going!"}
            </Text>
          </View>

          <TouchableOpacity
            className="bg-[#58CC02] rounded-2xl py-4 items-center"
            onPress={() => onNext(isCorrect)}
            activeOpacity={0.85}
          >
            <Text className="text-white text-base font-bold">
              {isLast ? "Finish Lesson" : "Next Question"}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// Audio Step — simulated (real audio in Phase 8)
function AudioStep({
  card,
  onNext,
  isLast,
}: {
  card: VocabCard;
  onNext: () => void;
  isLast: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasListened, setHasListened] = useState(false);
  const [playCount, setPlayCount] = useState(0);

  async function handlePlay() {
    if (isPlaying) return;
    setIsPlaying(true);

    // Simulate 2 second audio playback
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsPlaying(false);
    setHasListened(true);
    setPlayCount((c) => c + 1);
  }

  return (
    <View className="flex-1 px-5 justify-center gap-6">
      {/* Word display */}
      <View className="items-center gap-3">
        <Text className="text-7xl">{card.emoji}</Text>
        <Text className="text-4xl font-extrabold text-[#3C3C3C] text-center">
          {card.word}
        </Text>
        <Text className="text-lg text-[#777777] text-center">
          {card.translation}
        </Text>
        {card.pronunciation && (
          <View className="bg-[#F7F7F7] px-4 py-2 rounded-full">
            <Text className="text-sm text-[#777777] text-center">
              /{card.pronunciation}/
            </Text>
          </View>
        )}
      </View>

      {/* Play button */}
      <View className="items-center gap-3">
        <TouchableOpacity
          onPress={handlePlay}
          disabled={isPlaying}
          activeOpacity={0.7}
        >
          <View
            className="w-24 h-24 rounded-full items-center justify-center"
            style={{
              backgroundColor: isPlaying ? colors.primaryLight : colors.primary,
            }}
          >
            <Text className="text-4xl">{isPlaying ? "⏸️" : "🔊"}</Text>
          </View>
        </TouchableOpacity>

        <Text className="text-sm text-[#777777]">
          {isPlaying
            ? "Playing..."
            : hasListened
              ? `Tap to replay (${playCount}x)`
              : "Tap to listen"}
        </Text>
      </View>

      {/* Repeat prompt */}
      {hasListened && (
        <View className="bg-[#E5F6FE] rounded-2xl px-5 py-4 items-center gap-1">
          <Text className="text-sm font-bold text-[#1CB0F6]">
            🗣️ Now say it out loud!
          </Text>
          <Text className="text-xs text-[#777777] text-center">
            Repeat the word to practice your pronunciation
          </Text>
        </View>
      )}

      {/* Next button */}
      {hasListened && (
        <TouchableOpacity
          className="bg-[#58CC02] rounded-2xl py-4 items-center"
          onPress={onNext}
          activeOpacity={0.85}
        >
          <Text className="text-white text-base font-bold">
            {isLast ? "Finish Lesson" : "Next Word"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
// Complete Screen
function CompleteScreen({
  xpReward,
  score,
  total,
  onContinue,
}: {
  xpReward: number;
  score?: number;
  total?: number;
  onContinue: () => void;
}) {
  return (
    <View className="flex-1 items-center justify-center px-6 gap-6">
      <Text className="text-8xl">🎉</Text>
      <Text className="text-3xl font-extrabold text-[#3C3C3C] text-center">
        Lesson Complete!
      </Text>

      {score !== undefined && total !== undefined && (
        <Text className="text-base text-[#777777] text-center">
          You got {score} out of {total} correct
        </Text>
      )}

      <View className="bg-[#E8F9D9] rounded-2xl px-8 py-5 items-center gap-1">
        <Text className="text-4xl font-extrabold text-[#58CC02]">
          +{xpReward}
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

// Main Lesson Screen
export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addXP, completeLesson, completedLessons } = useUserStore();
  const { resetLesson } = useLessonStore();

  const lesson = lessons.find((l) => l.id === id);
  const isAlreadyCompleted = completedLessons.includes(id ?? "");

  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  if (!lesson) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg text-[#777777]">Lesson not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const steps =
    lesson.type === "vocabulary" || lesson.type === "audio"
      ? (lesson.vocabulary ?? [])
      : (lesson.questions ?? []);

  const totalSteps = steps.length;
  const progress = totalSteps > 0 ? step / totalSteps : 0;

  function handleNext(correct?: boolean) {
    if (correct === true) setScore((s) => s + 1);

    if (step + 1 >= totalSteps) {
      if (!isAlreadyCompleted) {
        addXP(lesson!.xpReward);
        completeLesson(lesson!.id);
      }
      setCompleted(true);
    } else {
      setStep((s) => s + 1);
    }
  }

  function handleContinue() {
    resetLesson();
    router.back();
  }

  function handleBack() {
    resetLesson();
    router.back();
  }

  if (completed) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <CompleteScreen
          xpReward={isAlreadyCompleted ? 0 : lesson.xpReward}
          score={lesson.type === "quiz" ? score : undefined}
          total={lesson.type === "quiz" ? totalSteps : undefined}
          onContinue={handleContinue}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-2 pb-4 gap-4">
        <TouchableOpacity onPress={handleBack}>
          <Text className="text-2xl text-[#777777]">✕</Text>
        </TouchableOpacity>

        <View className="flex-1 h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
          <View
            style={[styles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>

        <View className="flex-row items-center gap-1 bg-[#FFF3E0] px-3 py-1 rounded-full">
          <Text className="text-sm">⭐</Text>
          <Text className="text-sm font-bold text-[#FF9600]">
            {lesson.xpReward} XP
          </Text>
        </View>
      </View>

      {/* Step counter */}
      <Text className="text-xs text-[#AFAFAF] text-center mb-2">
        {step + 1} of {totalSteps}
      </Text>

      {/* Content */}
      {lesson.type === "vocabulary" && lesson.vocabulary && (
        <VocabStep
          key={step}
          card={lesson.vocabulary[step]}
          onNext={() => handleNext()}
          isLast={step + 1 >= totalSteps}
        />
      )}

      {lesson.type === "quiz" && lesson.questions && (
        <QuizStep
          key={step}
          question={lesson.questions[step].question}
          options={lesson.questions[step].options}
          correctIndex={lesson.questions[step].correctIndex}
          onNext={(correct) => handleNext(correct)}
          isLast={step + 1 >= totalSteps}
        />
      )}

      {lesson.type === "audio" && lesson.vocabulary && (
        <AudioStep
          key={step}
          card={lesson.vocabulary[step]}
          onNext={() => handleNext()}
          isLast={step + 1 >= totalSteps}
        />
      )}

      {lesson.type !== "vocabulary" &&
        lesson.type !== "quiz" &&
        lesson.type !== "audio" && (
          <View className="flex-1 items-center justify-center px-6 gap-4">
            <Text className="text-6xl">🚧</Text>
            <Text className="text-xl font-bold text-[#3C3C3C] text-center">
              Coming in next phase!
            </Text>
            <TouchableOpacity
              className="bg-[#58CC02] rounded-2xl py-4 px-10 items-center mt-4"
              onPress={handleBack}
            >
              <Text className="text-white font-bold text-base">Go Back</Text>
            </TouchableOpacity>
          </View>
        )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 99,
  },
});
