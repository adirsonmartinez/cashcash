import { useFocusEffect } from "expo-router";
import { setStatusBarStyle, type StatusBarStyle } from "expo-status-bar";
import { useCallback } from "react";

/**
 * Ajusta el estilo del status bar (claro/oscuro) cuando la pantalla está
 * enfocada. Útil con tabs, donde varias pantallas están montadas a la vez:
 * la que recibe foco impone su estilo.
 */
export function useFocusedStatusBar(style: StatusBarStyle) {
  useFocusEffect(
    useCallback(() => {
      setStatusBarStyle(style);
    }, [style]),
  );
}
