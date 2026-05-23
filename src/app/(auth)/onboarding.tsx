import { colors } from "@/constants";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    emoji: "🦜",
    title: "Learn a new language",
    subtitle:
      "Master Spanish, French, Japanese and more with fun bite-sized lessons designed for busy people.",
    bg: "#E8F9D9",
    accent: colors.primary,
  },
  {
    id: "2",
    emoji: "🤖",
    title: "Your personal AI tutor",
    subtitle:
      "Chat with an AI language coach that adapts to your level and helps you speak with confidence.",
    bg: "#E5F6FE",
    accent: colors.secondary,
  },
  {
    id: "3",
    emoji: "🏆",
    title: "Stay motivated daily",
    subtitle:
      "Build streaks, earn XP, and climb the leaderboard as you make learning a daily habit.",
    bg: "#FFF3E0",
    accent: colors.accent,
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  function handleNext() {
    if (activeIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
      setActiveIndex(activeIndex + 1);
    } else {
      router.replace("/(auth)/language-select"); // ← must be this
    }
  }

  function handleSkip() {
    router.replace("/(auth)/sign-in");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Skip button */}
      <View className="px-6 pt-2 items-end h-11">
        {activeIndex < slides.length - 1 ? (
          <TouchableOpacity onPress={handleSkip}>
            <Text className="text-[15px] font-semibold text-[#777777]">
              Skip
            </Text>
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>

      {/* Slides — width/height are Dimensions-based, must use StyleSheet */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            {/* bg is dynamic per slide — must use inline style */}
            <View
              style={[styles.illustrationWrap, { backgroundColor: item.bg }]}
            >
              <Text className="text-[90px]">{item.emoji}</Text>
            </View>
            {/* accent color is dynamic per slide — must use inline style */}
            <Text
              style={{ color: item.accent }}
              className="text-[26px] font-extrabold text-center leading-[34px] mb-3"
            >
              {item.title}
            </Text>
            <Text className="text-[15px] text-[#777777] text-center leading-6">
              {item.subtitle}
            </Text>
          </View>
        )}
      />

      {/* Dots */}
      <View className="flex-row justify-center items-center gap-1.5 mt-6 mb-6">
        {slides.map((_, i) => (
          // width and backgroundColor are dynamic — must use inline style
          <View
            key={i}
            style={{
              width: i === activeIndex ? 24 : 8,
              backgroundColor:
                i === activeIndex ? colors.primary : colors.border,
            }}
            className="h-2 rounded-full"
          />
        ))}
      </View>

      {/* Button */}
      <View className="px-6 pb-6">
        {/* backgroundColor is dynamic per slide — must use inline style */}
        <TouchableOpacity
          style={{ backgroundColor: slides[activeIndex].accent }}
          className="rounded-[18px] py-[18px] items-center"
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text className="text-white text-base font-bold">
            {activeIndex === slides.length - 1 ? "Get Started 🚀" : "Next →"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Dimensions-based values — cannot use NativeWind
  flatList: {
    flexGrow: 0,
  },
  slide: {
    width,
    height: height * 0.62,
    alignItems: "center",
    paddingHorizontal: 28,
    paddingTop: 16,
  },
  illustrationWrap: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 36,
  },
});
