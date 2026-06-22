import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";

import type { IoniconName } from "@/features/store/models/store";
import { Text } from "@/shared/components/Text";
import { colors } from "@/shared/constants/colors";

interface MenuRowProps {
  icon: IoniconName;
  label: string;
  onPress?: () => void;
}

export function MenuRow({ icon, label, onPress }: MenuRowProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 px-4 py-3.5 active:opacity-70"
    >
      <View className="h-9 w-9 items-center justify-center rounded-full bg-neutral-200">
        <Ionicons name={icon} size={19} color={colors.foreground} />
      </View>
      {/* Body — 17pt */}
      <Text className="flex-1 text-[17px] text-neutral-900">{label}</Text>
      <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
    </Pressable>
  );
}
