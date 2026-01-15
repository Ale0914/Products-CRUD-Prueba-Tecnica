import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import { getProducts } from "@/services/products.api";

export const useProducts = (search?: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getProducts(search)
      .then(setProducts)
      .catch(() => setError("Error loading products"))
      .finally(() => setLoading(false));
  }, [search]);

  return { products, loading, error };
};
