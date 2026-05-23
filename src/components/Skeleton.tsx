import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated";

type Props = {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
};

export function Skeleton({
  width = "100%",
  height = 16,
  borderRadius = 8,
}: Props) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.4, { duration: 800 }),
        withTiming(1, { duration: 800 }),
      ),
      -1,
      false,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: "#E5E5E5",
        },
      ]}
    />
  );
}

export function LessonCardSkeleton() {
  return (
    <View className="items-center mb-8">
      <Skeleton width={80} height={80} borderRadius={40} />
      <View className="mt-2">
        <Skeleton width={80} height={24} borderRadius={12} />
      </View>
    </View>
  );
}

export function HomeHeaderSkeleton() {
  return (
    <View className="px-5 pt-4 pb-5 gap-4">
      <View className="flex-row items-center justify-between">
        <View className="gap-2">
          <Skeleton width={160} height={28} borderRadius={8} />
          <Skeleton width={100} height={20} borderRadius={99} />
        </View>
        <Skeleton width={56} height={56} borderRadius={16} />
      </View>
      <View className="gap-2">
        <View className="flex-row justify-between">
          <Skeleton width={80} height={14} borderRadius={4} />
          <Skeleton width={60} height={14} borderRadius={4} />
        </View>
        <Skeleton width="100%" height={10} borderRadius={99} />
      </View>
    </View>
  );
}

export function ProfileSkeleton() {
  return (
    <View className="px-5 pt-4 gap-5">
      <Skeleton width={160} height={28} borderRadius={8} />
      <View className="items-center gap-3">
        <Skeleton width={96} height={96} borderRadius={48} />
        <Skeleton width={140} height={20} borderRadius={6} />
        <Skeleton width={200} height={16} borderRadius={6} />
      </View>
      <View className="flex-row gap-3">
        <Skeleton width={100} height={80} borderRadius={16} />
        <Skeleton width={100} height={80} borderRadius={16} />
        <Skeleton width={100} height={80} borderRadius={16} />
      </View>
      <Skeleton width="100%" height={90} borderRadius={16} />
      <View className="gap-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} width="100%" height={72} borderRadius={16} />
        ))}
      </View>
    </View>
  );
}
