import { useContext } from "react";
import { ProductsContext } from "../contexts/ProductsContext/ProductsContext";

export default function useProductsContext() {
  const productsContext = useContext(ProductsContext);

  if (!productsContext)
    throw new Error("useProducts must be used within ProductsProvider");
  return productsContext;
}
