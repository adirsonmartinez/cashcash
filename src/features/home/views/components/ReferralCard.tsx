import { Pressable, Text, View } from "react-native";

interface ReferralCardProps {
  programName: string;
  reward: number;
  onInvite?: () => void;
}

export function ReferralCard({ programName, reward, onInvite }: ReferralCardProps) {
  return (
    <View className="rounded-2xl bg-white p-5">
      <Text className="text-xl font-bold leading-snug text-neutral-900">
        Recomienda {programName} y gana ${reward}
      </Text>

      <Pressable
        onPress={onInvite}
        className="mt-4 h-14 items-center justify-center rounded-full bg-neutral-800 active:opacity-90"
      >
        <Text className="text-base font-semibold text-white">Invitar ahora</Text>
      </Pressable>
    </View>
  );
}
