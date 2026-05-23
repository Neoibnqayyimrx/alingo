import type { Language } from "@/types";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  language: Language;
  selected?: boolean;
  onPress: (language: Language) => void;
};

export default function LanguageCard({ language, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      className={`flex-row items-center rounded-2xl p-[14px] gap-3 border-[1.5px] ${
        selected ? "border-[#58CC02] bg-[#E8F9D9]" : "border-[#E5E5E5] bg-white"
      }`}
      onPress={() => onPress(language)}
      activeOpacity={0.7}
    >
      <Text className="text-[32px]">{language.flag}</Text>
      <View className="flex-1">
        <Text
          className={`text-[15px] font-bold ${
            selected ? "text-[#46A302]" : "text-[#3C3C3C]"
          }`}
        >
          {language.name}
        </Text>
        <Text className="text-[13px] text-[#777777] mt-0.5">
          {language.nativeName}
        </Text>
      </View>
      {selected && (
        <View className="w-[26px] h-[26px] rounded-full bg-[#58CC02] items-center justify-center">
          <Text className="text-white text-[13px] font-bold">✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
