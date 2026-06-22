import { Separator, Surface } from "heroui-native";
import { Fragment } from "react";

import type { IoniconName } from "@/features/store/models/store";
import { MenuRow } from "./MenuRow";

export interface StoreMenuItem {
  id: string;
  label: string;
  icon: IoniconName;
  onPress?: () => void;
}

interface StoreMenuProps {
  items: StoreMenuItem[];
}

export function StoreMenu({ items }: StoreMenuProps) {
  return (
    <Surface className="overflow-hidden rounded-2xl">
      {items.map((item, index) => (
        <Fragment key={item.id}>
          {/* Separador con sangría (alineado al texto, no al icono) */}
          {index > 0 && <Separator className="ml-16" />}
          <MenuRow icon={item.icon} label={item.label} onPress={item.onPress} />
        </Fragment>
      ))}
    </Surface>
  );
}
