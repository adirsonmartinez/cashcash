import { Typography } from "heroui-native";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useHomeViewModel } from "@/features/home/viewmodels/useHomeViewModel";
import { BusinessGoalCard } from "./components/BusinessGoalCard";
import { HomeHeader } from "./components/HomeHeader";
import { QuickActions } from "./components/QuickActions";
import { ReferralCard } from "./components/ReferralCard";
import { SalesSummary } from "./components/SalesSummary";

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const vm = useHomeViewModel();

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
        <View className="-mt-6 flex-1 gap-7 rounded-t-[32px] bg-neutral-100 px-4 pb-10 pt-7">
          <SalesSummary amount={vm.todaySales} />

          <QuickActions actions={vm.quickActions} />

          <ReferralCard
            programName={vm.referral.programName}
            reward={vm.referral.reward}
          />

          <View>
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
