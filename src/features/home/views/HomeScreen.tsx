import { ScrollView, Text, View } from "react-native";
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
        showsVerticalScrollIndicator={false}
      >
        {/* Cabecera: única franja con fondo oscuro */}
        <View
          className="bg-black px-5 pb-12"
          style={{ paddingTop: insets.top + 12 }}
        >
          <HomeHeader userName={vm.userName} />
          <Text className="mt-8 text-xl text-white">{vm.greeting}</Text>
        </View>

        {/* Hoja clara con el contenido principal (solapa el header para las esquinas) */}
        <View className="-mt-6 flex-1 gap-6 rounded-t-[32px] bg-neutral-100 px-5 pb-10 pt-7">
          <SalesSummary amount={vm.todaySales} />

          <QuickActions actions={vm.quickActions} />

          <ReferralCard
            programName={vm.referral.programName}
            reward={vm.referral.reward}
          />

          <View>
            <Text className="mb-3 text-xl font-bold text-neutral-900">
              Tu negocio
            </Text>
            <BusinessGoalCard goal={vm.goal} percent={vm.goalPercent} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
