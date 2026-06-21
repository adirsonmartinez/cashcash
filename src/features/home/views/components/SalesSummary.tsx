import { Text, View } from "react-native";

import { formatCurrency } from "@/shared/utils/currency";

interface SalesSummaryProps {
  amount: number;
}

export function SalesSummary({ amount }: SalesSummaryProps) {
  return (
    <View>
      <Text className="text-5xl font-bold text-neutral-900">
        {formatCurrency(amount)}
      </Text>
      <Text className="mt-1 text-base text-neutral-500">Ventas de hoy</Text>
    </View>
  );
}
