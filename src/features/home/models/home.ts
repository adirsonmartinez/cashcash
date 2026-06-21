import type { ComponentProps } from "react";
import type { Ionicons } from "@expo/vector-icons";

export type IoniconName = ComponentProps<typeof Ionicons>["name"];

/** Acción rápida mostrada en el carrusel del home. */
export interface QuickAction {
  id: string;
  label: string;
}

/** Promoción de referidos. */
export interface Referral {
  programName: string;
  reward: number;
}

/** Meta del negocio para el mes en curso. */
export interface BusinessGoal {
  businessName: string;
  message: string;
  current: number;
  target: number;
}

/** Datos que alimentan la pantalla de inicio. */
export interface HomeData {
  userName: string;
  greeting: string;
  todaySales: number;
  quickActions: QuickAction[];
  referral: Referral;
  goal: BusinessGoal;
}
