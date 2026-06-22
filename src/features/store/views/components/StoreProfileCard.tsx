import { Ionicons } from "@expo/vector-icons";
import { Surface } from "heroui-native";
import { Pressable, View } from "react-native";

import type { Store } from "@/features/store/models/store";
import { Text } from "@/shared/components/Text";

interface StoreProfileCardProps {
  store: Store;
  onPress?: () => void;
}

export function StoreProfileCard({ store, onPress }: StoreProfileCardProps) {
  const initial = store.name.trim().charAt(0).toUpperCase();

  return (
    <Pressable onPress={onPress} className="active:opacity-90">
      <Surface className="flex-row items-center gap-4 rounded-2xl p-4">
        {/* Logo de la tienda */}
        <View className="h-16 w-16 items-center justify-center rounded-2xl bg-accent">
          <Text className="text-[26px] font-semibold text-accent-foreground">
            {initial}
          </Text>
        </View>

        <View className="flex-1">
          {/* Title 2 — 22pt */}
          <Text className="text-[22px] font-medium text-neutral-900">
            {store.name}
          </Text>
          {/* Subheadline — 15pt, secundario */}
          <Text color="muted" className="mt-0.5 text-[15px]">
            {store.category}
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={22} color="#9ca3af" />
      </Surface>
    </Pressable>
  );
}
