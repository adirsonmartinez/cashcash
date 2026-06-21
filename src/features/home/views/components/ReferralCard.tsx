import { Button, Surface, Typography } from "heroui-native";

interface ReferralCardProps {
  programName: string;
  reward: number;
  onInvite?: () => void;
}

export function ReferralCard({ programName, reward, onInvite }: ReferralCardProps) {
  return (
    <Surface className="rounded-2xl p-4">
      {/* Title 3 — 20pt */}
      <Typography className="text-[20px] font-bold leading-snug text-neutral-900">
        Recomienda {programName} y gana ${reward}
      </Typography>

      <Button
        variant="primary"
        size="lg"
        onPress={onInvite}
        className="mt-4 rounded-full bg-neutral-900"
      >
        Invitar ahora
      </Button>
    </Surface>
  );
}
