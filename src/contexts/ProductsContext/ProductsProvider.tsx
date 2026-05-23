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

  const [productDetails, setProductDetails] = useState<ProductType | undefined>(
    undefined,
  );

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(`Response not okay! ${response.status}`);
        }

        const json: ProductType[] = await response.json();
        console.log(json);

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

  async function createNewProduct({
    id,
    title,
    price,
    rating,
    description,
    category,
    image,
  }: ProductType) {
    try {
      const response = await fetch("https://example.org/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: { id },
          title: { title },
          price: { price },
          rating: { rating },
          description: { description },
          category: { category },
          image: { image },
        }),

        // …
      });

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
  }

  const fetchProductDetails = async (productId: string) => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${productId}`,
      );

      if (!response.ok) {
        throw new Error(`Response not okay! ${response.status}`);
      }

      const json: ProductType = await response.json();

      setProductDetails(json);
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

  return (
    <ProductsContext.Provider
      value={{
        products,
        isLoading,
        error,
        createNewProduct,
        fetchProductDetails,
        productDetails,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
