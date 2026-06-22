import { Typography } from "heroui-native";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useHomeViewModel } from "@/features/home/viewmodels/useHomeViewModel";
import { useFocusedStatusBar } from "@/shared/hooks/useFocusedStatusBar";
import { BusinessGoalCard } from "./components/BusinessGoalCard";
import { HomeHeader } from "./components/HomeHeader";
import { QuickActions } from "./components/QuickActions";
import { ReferralCard } from "./components/ReferralCard";
import { SalesSummary } from "./components/SalesSummary";

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const vm = useHomeViewModel();

  // Header oscuro → iconos del status bar claros
  useFocusedStatusBar("light");

  return (
    <View className="flex-1 bg-neutral-100">
      <ScrollView
        className="flex-1 bg-neutral-100"
        contentContainerStyle={{ flexGrow: 1 }}
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
      >
        {/* Cabecera: única franja con fondo oscuro */}
        <View
          className="bg-black px-4 pb-12"
          style={{ paddingTop: insets.top + 12 }}
        >
          <HomeHeader userName={vm.userName} />
          {/* Title 2 — 22pt */}
          <Typography className="mt-8 text-[22px] leading-snug text-white">
            {vm.greeting}
          </Typography>
        </View>

        {/* Hoja clara con el contenido principal (solapa el header para las esquinas) */}
        <View
          className="-mt-6 flex-1 rounded-t-[32px] bg-neutral-100 px-4 pt-7"
          style={{ paddingBottom: insets.bottom + 64 }}
        >
          <SalesSummary amount={vm.todaySales} />

          <View className="mt-7">
            <QuickActions actions={vm.quickActions} />
          </View>

          {/* Espacio reducido respecto al carrusel */}
          <View className="mt-4">
            <ReferralCard
              programName={vm.referral.programName}
              reward={vm.referral.reward}
            />
          </View>

          <View className="mt-7">
            {/* Title 3 — 20pt */}
            <Typography className="mb-3 text-[20px] font-bold text-neutral-900">
              Tu negocio
            </Typography>
            <BusinessGoalCard goal={vm.goal} percent={vm.goalPercent} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
