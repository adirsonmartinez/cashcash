import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

import type { BusinessGoal } from "@/features/home/models/home";
import { formatCurrency } from "@/shared/utils/currency";

interface BusinessGoalCardProps {
  goal: BusinessGoal;
  percent: number;
  onPress?: () => void;
}

export function BusinessGoalCard({ goal, percent, onPress }: BusinessGoalCardProps) {
  return (
    <Pressable onPress={onPress} className="rounded-2xl bg-white p-5 active:opacity-90">
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-neutral-900">
          {goal.businessName}
        </Text>
        <Ionicons name="chevron-forward" size={22} color="#9ca3af" />
      </View>

      <Text className="mt-2 text-base leading-snug text-neutral-400">
        {goal.message}
      </Text>

      {/* Barra de progreso */}
      <View className="mt-4 h-6 justify-center">
        <View className="h-2.5 overflow-hidden rounded-full bg-neutral-200">
          <View
            className="h-full rounded-full bg-green-700"
            style={{ width: `${percent}%` }}
          />
        </View>
        <Text className="absolute self-center text-xs font-semibold text-neutral-600">
          {percent}%
        </Text>
      </View>

      <View className="mt-3 flex-row items-center justify-between">
        <Text className="text-base text-neutral-500">
          {formatCurrency(goal.current)}
        </Text>
        <Text className="text-base text-neutral-500">
          de {formatCurrency(goal.target)}
        </Text>
      </View>
    </Pressable>
  );
}
