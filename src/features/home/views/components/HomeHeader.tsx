import { Ionicons } from "@expo/vector-icons";
import { Avatar } from "heroui-native";
import { Pressable, View } from "react-native";

import { Text } from "@/shared/components/Text";

interface HomeHeaderProps {
  userName: string;
  onNotificationsPress?: () => void;
  onMessagesPress?: () => void;
}

export function HomeHeader({
  userName,
  onNotificationsPress,
  onMessagesPress,
}: HomeHeaderProps) {
  const initial = userName.trim().charAt(0).toUpperCase();

  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-3">
        <Avatar size="md" color="default" alt={userName}>
          <Avatar.Fallback>
            <Text className="text-base font-semibold text-neutral-900">
              {initial}
            </Text>
          </Avatar.Fallback>
        </Avatar>
        {/* Headline — 17pt semibold */}
        <Text className="text-[17px] font-semibold text-white">{userName}</Text>
      </View>

      <View className="flex-row items-center gap-5">
        <Pressable hitSlop={8} onPress={onNotificationsPress}>
          <Ionicons name="notifications-outline" size={24} color="#ffffff" />
        </Pressable>
        <Pressable hitSlop={8} onPress={onMessagesPress}>
          <Ionicons name="chatbubble-outline" size={24} color="#ffffff" />
        </Pressable>
      </View>
    </View>
  );
}
