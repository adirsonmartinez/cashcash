import { Pressable, ScrollView, Text, View } from "react-native";

import type { QuickAction } from "@/features/home/models/home";

interface QuickActionsProps {
  actions: QuickAction[];
  onActionPress?: (action: QuickAction) => void;
}

export function QuickActions({ actions, onActionPress }: QuickActionsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 12 }}
    >
      {actions.map((action) => (
        <Pressable
          key={action.id}
          onPress={() => onActionPress?.(action)}
          className="h-[108px] w-[118px] justify-between rounded-2xl bg-white px-3 py-4"
        >
          <View className="h-9 w-9 items-center justify-center rounded-full border-2 border-neutral-900">
            <Text className="text-base font-bold text-neutral-900">$</Text>
          </View>
          <Text
            numberOfLines={1}
            className="text-[15px] font-semibold text-neutral-900"
          >
            {action.label}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
