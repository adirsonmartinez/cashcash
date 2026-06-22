import type { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";

export type IoniconName = ComponentProps<typeof Ionicons>["name"];

/** Producto del catálogo de la tienda. */
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category?: string;
}

/** Datos de la tienda del usuario. */
export interface Store {
  name: string;
  category: string;
}
