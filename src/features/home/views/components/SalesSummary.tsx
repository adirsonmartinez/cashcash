import { Typography } from "heroui-native";
import { View } from "react-native";

import { formatCurrency } from "@/shared/utils/currency";

interface SalesSummaryProps {
  amount: number;
}

export function SalesSummary({ amount }: SalesSummaryProps) {
  return (
    <View>
      {/* Cifra protagonista — 40pt bold (por encima de Large Title) */}
      <Typography className="text-[40px] font-bold leading-tight text-neutral-900">
        {formatCurrency(amount)}
      </Typography>
      {/* Subheadline — 15pt, secundario */}
      <Typography color="muted" className="mt-1 text-[15px]">
        Ventas de hoy
      </Typography>
    </View>
  );
}
