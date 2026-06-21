import { useMemo } from "react";

import type { HomeData } from "@/features/home/models/home";

// Datos simulados (mock) — se reemplazarán por la capa de servicios/API más adelante.
const MOCK_HOME_DATA: HomeData = {
  userName: "Adirson",
  greeting: "Hola, que bueno verte por aquí.",
  todaySales: 1500,
  quickActions: [
    { id: "inventory", label: "Inventario" },
    { id: "sales", label: "Ventas" },
    { id: "pos", label: "Pos" },
    { id: "team", label: "Equipo" },
  ],
  referral: { programName: "Linktrive", reward: 50 },
  goal: {
    businessName: "Novus",
    message: "Alcanza la meta este mes y desbloquea tasas menores el próximo mes",
    current: 350,
    target: 1500,
  },
};

export interface HomeViewModel extends HomeData {
  /** Progreso de la meta en rango 0–1. */
  goalProgress: number;
  /** Progreso de la meta en porcentaje entero (0–100). */
  goalPercent: number;
}

/**
 * ViewModel del Home. Expone los datos y los valores derivados que consume la View.
 * La lógica de presentación vive aquí; la View solo renderiza.
 */
export function useHomeViewModel(): HomeViewModel {
  const data = MOCK_HOME_DATA;

  return useMemo(() => {
    const ratio = data.goal.target > 0 ? data.goal.current / data.goal.target : 0;
    const goalProgress = Math.min(Math.max(ratio, 0), 1);

    return {
      ...data,
      goalProgress,
      goalPercent: Math.round(goalProgress * 100),
    };
  }, [data]);
}
