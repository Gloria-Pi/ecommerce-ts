import { createContext } from "react";
import type { ProductType } from "../../utils/constants";

export type ProductsContextType = {
  products: ProductType[];
  productDetails: ProductType | undefined;
  isLoading: boolean;
  error: string | null;
  fetchProductDetails: (productId: string) => Promise<void>;
  createNewProduct: ({
    id,
    title,
    price,
    rating,
    description,
    category,
    image,
  }: ProductType) => Promise<void>;
};

export const ProductsContext = createContext<ProductsContextType | undefined>(
  undefined,
);
