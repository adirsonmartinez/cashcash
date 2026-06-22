import { Ionicons } from "@expo/vector-icons";
import { Surface, Typography } from "heroui-native";
import { Pressable, View } from "react-native";

import type { Store } from "@/features/store/models/store";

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
        <View className="h-16 w-16 items-center justify-center rounded-2xl bg-neutral-900">
          <Typography className="text-[26px] font-bold text-white">
            {initial}
          </Typography>
        </View>

        <View className="flex-1">
          {/* Title 2 — 22pt */}
          <Typography className="text-[22px] font-bold text-neutral-900">
            {store.name}
          </Typography>
          {/* Subheadline — 15pt, secundario */}
          <Typography color="muted" className="mt-0.5 text-[15px]">
            {store.category}
          </Typography>
        </View>

        <Ionicons name="chevron-forward" size={22} color="#9ca3af" />
      </Surface>
    </Pressable>
  );
}
