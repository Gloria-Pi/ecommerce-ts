import { createContext } from "react";
import type { ProductType } from "../../utils/constants";

export type ProductsContextType = {
  products: ProductType[];
  isLoading: boolean;
  error: string | null;
};

export const ProductsContext = createContext<ProductsContextType | undefined>(
  undefined,
);
