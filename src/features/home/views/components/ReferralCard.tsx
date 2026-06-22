import { Button, Surface } from "heroui-native";

import { Text } from "@/shared/components/Text";

interface ReferralCardProps {
  programName: string;
  reward: number;
  onInvite?: () => void;
}

export function ReferralCard({ programName, reward, onInvite }: ReferralCardProps) {
  return (
    <Surface className="rounded-2xl p-4">
      {/* Body — 17pt, normal */}
      <Text className="text-[17px] font-normal leading-snug text-neutral-900">
        Recomienda {programName} y gana ${reward}
      </Text>

      <Button
        variant="primary"
        size="lg"
        onPress={onInvite}
        className="mt-4 rounded-full"
      >
        Invitar ahora
      </Button>
    </Surface>
  );
}
