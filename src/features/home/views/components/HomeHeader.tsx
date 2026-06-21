import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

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
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 rounded-full bg-neutral-600" />
        <Text className="text-base font-semibold text-white">{userName}</Text>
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
