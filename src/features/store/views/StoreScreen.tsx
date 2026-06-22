import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useStoreViewModel } from "@/features/store/viewmodels/useStoreViewModel";
import { Text } from "@/shared/components/Text";
import { useFocusedStatusBar } from "@/shared/hooks/useFocusedStatusBar";
import { StoreMenu, type StoreMenuItem } from "./components/StoreMenu";
import { StoreProfileCard } from "./components/StoreProfileCard";

const MENU_ITEMS: StoreMenuItem[] = [
  { id: "customize", label: "Personalizar tienda", icon: "color-palette-outline" },
  { id: "products", label: "Productos", icon: "cube-outline" },
  { id: "categories", label: "Categorías y variaciones", icon: "pricetags-outline" },
];

export function StoreScreen() {
  const insets = useSafeAreaInsets();
  const vm = useStoreViewModel();

  // Pantalla clara → iconos del status bar oscuros
  useFocusedStatusBar("dark");

  return (
    <View className="flex-1 bg-neutral-100">
      <ScrollView
        className="flex-1 bg-neutral-100"
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
      >
        <View
          className="px-4"
          style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 64 }}
        >
          {/* Large Title — 34pt */}
          <Text className="text-[34px] font-medium text-neutral-900">
            Mi tienda
          </Text>

          {/* Perfil de la tienda */}
          <View className="mt-5">
            <StoreProfileCard store={vm.store} />
          </View>

          {/* Menú de opciones */}
          <Text className="mb-3 mt-7 text-[20px] font-medium text-neutral-900">
            Opciones
          </Text>
          <StoreMenu items={MENU_ITEMS} />
        </View>
      </ScrollView>
    </View>
  );
}
