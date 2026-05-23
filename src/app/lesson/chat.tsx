import { colors } from "@/constants";
import { useStreamChat } from "@/hooks/useStreamChat";
import { useLanguageStore, useUserStore } from "@/store";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Message = {
  id: string;
  text: string;
  isUser: boolean;
  createdAt: Date;
};

const TUTOR_XP = 25;
const CHANNEL_ID = "ai-tutor";

export default function ChatLesson() {
  const router = useRouter();
  const { user } = useUser();
  const { isReady, error } = useStreamChat();
  const { addXP, completeLesson, completedLessons } = useUserStore();
  const { selectedLanguage } = useLanguageStore();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const isCompleted = completedLessons.includes("lesson-6");

  // Initial greeting from tutor
  useEffect(() => {
    const greeting: Message = {
      id: "greeting",
      text: `Bonjour! I am your ${selectedLanguage?.name ?? "language"} tutor. Let's practice together! Try saying something in ${selectedLanguage?.name ?? "your target language"} or ask me anything. Type "done" when you want to finish.`,
      isUser: false,
      createdAt: new Date(),
    };
    setMessages([greeting]);
  }, []);

  async function handleSend() {
    if (!input.trim() || sending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      isUser: true,
      createdAt: new Date(),
    };

    const userInput = input.trim().toLowerCase();
    setInput("");
    setMessages((prev) => [...prev, userMessage]);
    setSending(true);

    // Check if user wants to end session
    if (userInput === "done" || userInput === "exit" || userInput === "bye") {
      if (!isCompleted) {
        addXP(TUTOR_XP);
        completeLesson("lesson-6");
      }
      setSessionDone(true);
      setSending(false);
      return;
    }

    try {
      // Call our AI API route
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.text,
          language: selectedLanguage?.name ?? "Spanish",
          history: messages.map((m) => ({
            role: m.isUser ? "user" : "assistant",
            content: m.text,
          })),
        }),
      });

      const { reply } = await response.json();

      const tutorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: reply,
        isUser: false,
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, tutorMessage]);
    } catch {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I had trouble responding. Please try again!",
        isUser: false,
        createdAt: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setSending(false);
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }

  if (error) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View className="flex-1 items-center justify-center px-6 gap-4">
          <Text className="text-4xl">⚠️</Text>
          <Text className="text-base text-[#777777] text-center">{error}</Text>
          <TouchableOpacity
            className="bg-[#58CC02] rounded-2xl py-4 px-8 items-center"
            onPress={() => router.back()}
          >
            <Text className="text-white font-bold">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (sessionDone) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View className="flex-1 items-center justify-center px-6 gap-6">
          <Text className="text-8xl">🎉</Text>
          <Text className="text-3xl font-extrabold text-[#3C3C3C] text-center">
            Great session!
          </Text>
          <Text className="text-base text-[#777777] text-center">
            You practiced {messages.filter((m) => m.isUser).length} messages
            with your AI tutor
          </Text>
          <View className="bg-[#E8F9D9] rounded-2xl px-8 py-5 items-center gap-1">
            <Text className="text-4xl font-extrabold text-[#58CC02]">
              +{isCompleted ? 0 : TUTOR_XP}
            </Text>
            <Text className="text-sm font-semibold text-[#46A302]">
              XP earned
            </Text>
          </View>
          <TouchableOpacity
            className="bg-[#58CC02] rounded-2xl py-4 px-12 items-center"
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <Text className="text-white text-base font-bold">Continue</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-2 pb-4 border-b border-[#E5E5E5] gap-3">
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-2xl text-[#777777]">✕</Text>
        </TouchableOpacity>
        <View className="w-10 h-10 rounded-full bg-[#E8F9D9] items-center justify-center">
          <Text className="text-xl">🤖</Text>
        </View>
        <View className="flex-1">
          <Text className="text-base font-bold text-[#3C3C3C]">
            AI Language Tutor
          </Text>
          <Text className="text-xs text-[#58CC02]">
            {selectedLanguage?.flag} {selectedLanguage?.name} • Online
          </Text>
        </View>
        <View className="bg-[#FFF3E0] px-3 py-1 rounded-full">
          <Text className="text-xs font-bold text-[#FF9600]">
            +{TUTOR_XP} XP
          </Text>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
        renderItem={({ item }) => (
          <View
            className={`flex-row mb-3 ${
              item.isUser ? "justify-end" : "justify-start"
            }`}
          >
            {!item.isUser && (
              <View className="w-8 h-8 rounded-full bg-[#E8F9D9] items-center justify-center mr-2 mt-1">
                <Text className="text-sm">🤖</Text>
              </View>
            )}
            <View
              className="rounded-2xl px-4 py-3 max-w-[75%]"
              style={{
                backgroundColor: item.isUser ? colors.primary : colors.surface,
                borderBottomRightRadius: item.isUser ? 4 : 16,
                borderBottomLeftRadius: item.isUser ? 16 : 4,
              }}
            >
              <Text
                className="text-sm leading-5"
                style={{
                  color: item.isUser ? colors.textWhite : colors.textPrimary,
                }}
              >
                {item.text}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Typing indicator */}
      {sending && (
        <View className="flex-row items-center px-5 pb-2 gap-2">
          <View className="w-8 h-8 rounded-full bg-[#E8F9D9] items-center justify-center">
            <Text className="text-sm">🤖</Text>
          </View>
          <View className="bg-[#F7F7F7] rounded-2xl px-4 py-3">
            <Text className="text-sm text-[#777777]">Typing...</Text>
          </View>
        </View>
      )}

      {/* Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View className="flex-row items-center px-4 py-3 border-t border-[#E5E5E5] gap-3">
          <TextInput
            style={styles.input}
            placeholder={`Message your tutor... (type "done" to finish)`}
            placeholderTextColor="#AFAFAF"
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity
            className="w-10 h-10 rounded-full items-center justify-center"
            style={{
              backgroundColor: input.trim() ? colors.primary : colors.border,
            }}
            onPress={handleSend}
            disabled={!input.trim() || sending}
            activeOpacity={0.7}
          >
            <Text className="text-white text-base font-bold">↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  messageList: {
    padding: 16,
    paddingBottom: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: "#3C3C3C",
    backgroundColor: "#F7F7F7",
    maxHeight: 100,
  },
});
