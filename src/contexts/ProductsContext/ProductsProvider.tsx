import { useEffect, useState, type ReactNode } from "react";
import { ProductsContext } from "./ProductsContext";
import type { ProductType } from "../../utils/constants";

interface ProductsProviderProps {
  children: ReactNode;
}
export default function ProductsProvider({ children }: ProductsProviderProps) {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(`Response not okay! ${response.status}`);
        }

        const json = await response.json();
        setProducts(json);
      } catch (error: unknown) {
        if (error instanceof Error) {
          console.error(error);
          setError(error.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ProductsContext.Provider value={{ products, isLoading, error }}>
      {children}
    </ProductsContext.Provider>
  );
}
