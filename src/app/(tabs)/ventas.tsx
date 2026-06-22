import { Text, View } from "react-native";

import { useFocusedStatusBar } from "@/shared/hooks/useFocusedStatusBar";

export default function VentasTab() {
  useFocusedStatusBar("dark");

  return (
    <View className="flex-1 items-center justify-center bg-neutral-100">
      <Text className="text-xl font-semibold text-neutral-900">Ventas</Text>
      <Text className="mt-1 text-neutral-500">Próximamente</Text>
    </View>
  );
}
