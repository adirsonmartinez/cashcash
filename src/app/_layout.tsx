import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { HeroUINativeProvider } from "heroui-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import { ScopedTheme } from "uniwind";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        {/* App con tema claro fijo (diseño claro con header oscuro) */}
        <ScopedTheme theme="light">
          <HeroUINativeProvider>
            <StatusBar style="light" />
            <Stack screenOptions={{ headerShown: false }} />
          </HeroUINativeProvider>
        </ScopedTheme>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
