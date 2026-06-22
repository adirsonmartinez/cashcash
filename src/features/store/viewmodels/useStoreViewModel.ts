import { useMemo } from "react";

import type { Product, Store } from "@/features/store/models/store";

// Datos simulados (mock) — se reemplazarán por la capa de servicios/API.
const MOCK_STORE: Store = { name: "Novus", category: "Cafetería" };

const MOCK_PRODUCTS: Product[] = [
  { id: "1", name: "Café americano", price: 2.5, stock: 24 },
  { id: "2", name: "Cappuccino", price: 3, stock: 18 },
  { id: "3", name: "Croissant", price: 1.8, stock: 12 },
  { id: "4", name: "Jugo natural", price: 2.2, stock: 9 },
  { id: "5", name: "Sándwich de jamón", price: 4.5, stock: 6 },
];

export interface StoreViewModel {
  store: Store;
  products: Product[];
  productCount: number;
}

/**
 * ViewModel de "Mi tienda". Expone los datos de la tienda y su catálogo.
 */
export function useStoreViewModel(): StoreViewModel {
  return useMemo(
    () => ({
      store: MOCK_STORE,
      products: MOCK_PRODUCTS,
      productCount: MOCK_PRODUCTS.length,
    }),
    [],
  );
}
