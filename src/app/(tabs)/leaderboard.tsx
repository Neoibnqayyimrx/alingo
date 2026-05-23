import { colors } from "@/constants";
import { useUserStore } from "@/store";
import { useUser } from "@clerk/clerk-expo";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MOCK_PLAYERS = [
  { id: "1", name: "Maria G.", xp: 340, flag: "🇪🇸", isYou: false },
  { id: "2", name: "Yuki T.", xp: 290, flag: "🇯🇵", isYou: false },
  { id: "3", name: "Ahmed K.", xp: 210, flag: "🇸🇦", isYou: false },
  { id: "4", name: "Sophie L.", xp: 180, flag: "🇫🇷", isYou: false },
  { id: "5", name: "Carlos M.", xp: 150, flag: "🇧🇷", isYou: false },
  { id: "6", name: "Priya S.", xp: 120, flag: "🇮🇳", isYou: false },
  { id: "7", name: "Liu W.", xp: 95, flag: "🇨🇳", isYou: false },
];

const MEDAL = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const { xp } = useUserStore();
  const { user } = useUser();

  const displayName =
    user?.fullName?.split(" ")[0] ??
    user?.emailAddresses?.[0]?.emailAddress?.split("@")[0] ??
    "You";

  // Insert current user into leaderboard
  const allPlayers = [
    ...MOCK_PLAYERS,
    { id: "you", name: `${displayName} (You)`, xp, flag: "⭐", isYou: true },
  ].sort((a, b) => b.xp - a.xp);

  const userRank = allPlayers.findIndex((p) => p.isYou) + 1;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-5">
          <Text className="text-2xl font-extrabold text-[#3C3C3C]">
            Leaderboard 🏆
          </Text>
          <Text className="text-sm text-[#777777] mt-1">
            Weekly rankings reset every Monday
          </Text>
        </View>

        {/* User rank banner */}
        <View className="mx-5 mb-5 bg-[#E8F9D9] rounded-2xl p-4 flex-row items-center gap-3">
          <Text className="text-3xl">
            {userRank <= 3 ? MEDAL[userRank - 1] : `#${userRank}`}
          </Text>
          <View className="flex-1">
            <Text className="text-sm font-bold text-[#46A302]">
              Your ranking this week
            </Text>
            <Text className="text-xs text-[#777777]">
              {xp} XP earned • Keep going!
            </Text>
          </View>
        </View>

        {/* Player list */}
        <View className="px-5 gap-2">
          {allPlayers.map((player, index) => (
            <View
              key={player.id}
              className="flex-row items-center gap-3 rounded-2xl p-4"
              style={{
                backgroundColor: player.isYou
                  ? colors.primaryLight
                  : index < 3
                    ? "#FFFBF0"
                    : colors.surface,
                borderWidth: 1.5,
                borderColor: player.isYou
                  ? colors.primary
                  : index < 3
                    ? "#FFD700"
                    : colors.border,
              }}
            >
              {/* Rank */}
              <Text className="text-xl w-8 text-center">
                {index < 3 ? MEDAL[index] : `${index + 1}`}
              </Text>

              {/* Avatar */}
              <View
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{
                  backgroundColor: player.isYou
                    ? colors.primary
                    : colors.border,
                }}
              >
                <Text className="text-lg">{player.flag}</Text>
              </View>

              {/* Name */}
              <Text
                className="flex-1 text-sm font-bold"
                style={{
                  color: player.isYou ? colors.primaryDark : colors.textPrimary,
                }}
              >
                {player.name}
              </Text>

              {/* XP */}
              <View className="items-end">
                <Text
                  className="text-sm font-extrabold"
                  style={{
                    color: player.isYou ? colors.primary : colors.textPrimary,
                  }}
                >
                  {player.xp}
                </Text>
                <Text className="text-xs text-[#777777]">XP</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Empty state if 0 XP */}
        {xp === 0 && (
          <View className="items-center px-6 py-8 gap-3">
            <Text className="text-4xl">😴</Text>
            <Text className="text-sm text-[#777777] text-center">
              Complete lessons to earn XP and climb the rankings!
            </Text>
          </View>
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
