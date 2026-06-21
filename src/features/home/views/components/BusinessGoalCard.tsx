import { Ionicons } from "@expo/vector-icons";
import { Surface, Typography } from "heroui-native";
import { Pressable, View } from "react-native";

import type { BusinessGoal } from "@/features/home/models/home";
import { formatCurrency } from "@/shared/utils/currency";

interface BusinessGoalCardProps {
  goal: BusinessGoal;
  percent: number;
  onPress?: () => void;
}

export function BusinessGoalCard({ goal, percent, onPress }: BusinessGoalCardProps) {
  return (
    <Pressable onPress={onPress} className="active:opacity-90">
      <Surface className="rounded-2xl p-4">
        <View className="flex-row items-center justify-between">
          {/* Title 2 — 22pt */}
          <Typography className="text-[22px] font-bold text-neutral-900">
            {goal.businessName}
          </Typography>
          <Ionicons name="chevron-forward" size={22} color="#9ca3af" />
        </View>

        {/* Subheadline — 15pt, secundario */}
        <Typography color="muted" className="mt-2 text-[15px] leading-snug">
          {goal.message}
        </Typography>

        {/* Barra de progreso */}
        <View className="mt-4 h-6 justify-center">
          <View className="h-2.5 overflow-hidden rounded-full bg-neutral-200">
            <View
              className="h-full rounded-full bg-green-700"
              style={{ width: `${percent}%` }}
            />
          </View>
          {/* Caption — 12pt */}
          <Typography className="absolute self-center text-xs font-semibold text-neutral-600">
            {percent}%
          </Typography>
        </View>

        <View className="mt-3 flex-row items-center justify-between">
          <Typography color="muted" className="text-[15px]">
            {formatCurrency(goal.current)}
          </Typography>
          <Typography color="muted" className="text-[15px]">
            de {formatCurrency(goal.target)}
          </Typography>
        </View>
      </Surface>
    </Pressable>
  );
}
