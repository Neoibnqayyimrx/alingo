import { LanguageCard } from "@/components";
import { languages } from "@/data";
import { useLanguageStore } from "@/store";
import type { Language } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LanguageSelect() {
  const router = useRouter();
  const { setLanguage } = useLanguageStore();
  const [selected, setSelected] = useState<Language | null>(null);

  async function handleContinue() {
    if (!selected) return;

    // Set in Zustand store
    setLanguage(selected);

    // Write directly to AsyncStorage with Zustand's key format
    // to guarantee persistence before navigation
    await AsyncStorage.setItem(
      "language-store",
      JSON.stringify({
        state: { selectedLanguage: selected },
        version: 0,
      }),
    );

    router.replace("/(auth)/sign-in");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* Header */}
      <View className="px-6 pt-4 pb-5">
        <Text className="text-3xl font-extrabold text-[#3C3C3C] leading-9">
          What do you want{"\n"}to learn? 🌍
        </Text>
        <Text className="text-sm text-[#777777] mt-2">
          Choose a language to get started. You can change this later.
        </Text>
      </View>

      {/* Language list */}
      <FlatList
        data={languages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <LanguageCard
            language={item}
            selected={selected?.id === item.id}
            onPress={setSelected}
          />
        )}
      />

      {/* Continue button */}
      <View className="px-6 pb-6 pt-3 border-t border-[#E5E5E5] bg-white">
        <TouchableOpacity
          className={`rounded-[18px] py-[18px] items-center ${
            selected ? "bg-[#58CC02]" : "bg-[#E5E5E5]"
          }`}
          onPress={handleContinue}
          disabled={!selected}
          activeOpacity={0.85}
        >
          <Text className="text-white text-base font-bold">
            {selected
              ? `Start learning ${selected.flag} ${selected.name}`
              : "Select a language"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // FlatList contentContainerStyle must use StyleSheet
  list: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 10,
  },
});
