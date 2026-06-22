import { Ionicons } from "@expo/vector-icons";
import { Surface } from "heroui-native";
import { Pressable, View } from "react-native";

import type { Product } from "@/features/store/models/store";
import { Text } from "@/shared/components/Text";
import { colors } from "@/shared/constants/colors";
import { formatCurrency } from "@/shared/utils/currency";

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable onPress={onPress} className="active:opacity-90">
      <Surface className="flex-row items-center gap-3 rounded-2xl p-3">
        {/* Miniatura del producto */}
        <View className="h-14 w-14 items-center justify-center rounded-xl bg-neutral-200">
          <Ionicons name="cube-outline" size={24} color={colors.muted} />
        </View>

        <View className="flex-1">
          {/* Headline — 17pt */}
          <Text truncate className="text-[17px] font-semibold text-neutral-900">
            {product.name}
          </Text>
          {/* Footnote — 13pt, secundario */}
          <Text color="muted" className="mt-0.5 text-[13px]">
            {product.stock} en stock
          </Text>
        </View>

        {/* Headline — 17pt */}
        <Text className="text-[17px] font-semibold text-neutral-900">
          {formatCurrency(product.price)}
        </Text>
      </Surface>
    </Pressable>
  );
}
