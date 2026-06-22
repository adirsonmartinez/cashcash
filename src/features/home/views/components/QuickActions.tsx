import { Surface } from "heroui-native";
import { Pressable, ScrollView, View } from "react-native";

import type { QuickAction } from "@/features/home/models/home";
import { Text } from "@/shared/components/Text";

interface QuickActionsProps {
  actions: QuickAction[];
  onActionPress?: (action: QuickAction) => void;
}

export function QuickActions({ actions, onActionPress }: QuickActionsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="-mx-4"
      contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
    >
      {actions.map((action) => (
        <Pressable
          key={action.id}
          onPress={() => onActionPress?.(action)}
          className="active:opacity-90"
        >
          <Surface className="h-[108px] w-[118px] justify-between rounded-2xl px-3 py-4">
            <View className="h-9 w-9 items-center justify-center rounded-full border-2 border-accent">
              <Text className="text-base font-semibold text-accent">$</Text>
            </View>
            {/* Subheadline — 15pt */}
            <Text
              truncate
              className="text-[15px] font-semibold text-neutral-900"
            >
              {action.label}
            </Text>
          </Surface>
        </Pressable>
      ))}
    </ScrollView>
  );
}
