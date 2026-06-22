import { View } from "react-native";

import { Text } from "@/shared/components/Text";
import { formatCurrency } from "@/shared/utils/currency";

interface SalesSummaryProps {
  amount: number;
}

export function SalesSummary({ amount }: SalesSummaryProps) {
  return (
    <View>
      {/* Cifra protagonista — 40pt bold (por encima de Large Title) */}
      <Text className="text-[40px] font-medium leading-tight text-neutral-900">
        {formatCurrency(amount)}
      </Text>
      {/* Subheadline — 15pt, secundario */}
      <Text color="muted" className="mt-1 text-[15px]">
        Ventas de hoy
      </Text>
    </View>
  );
}
