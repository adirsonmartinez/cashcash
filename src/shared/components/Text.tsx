import { Typography } from "heroui-native";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ElementRef } from "react";

type TextProps = ComponentPropsWithoutRef<typeof Typography>;

/**
 * Texto de la app: envuelve `Typography` de HeroUI aplicando la fuente
 * de marca (`font-sans` → Fredoka). Usar este componente en vez de
 * `Typography` directamente para que toda la tipografía herede la fuente.
 */
export const Text = forwardRef<ElementRef<typeof Typography>, TextProps>(
  ({ className, ...props }, ref) => (
    <Typography ref={ref} className={`font-sans ${className ?? ""}`} {...props} />
  ),
);

Text.displayName = "Text";
