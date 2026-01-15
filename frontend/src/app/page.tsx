"use client";

import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { SearchInput } from "@/components/SearchInput";
import { ProductList } from "@/components/ProductList";
import { ProductForm } from "@/components/ProductForm";
import { createProduct } from "@/services/products.api";

export default function Home() {
  const [search, setSearch] = useState("");
  const { products, loading, error } = useProducts(search);

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* ✅ FORMULARIO PARA CREAR PRODUCTO */}
      <div className="mb-6">
        <ProductForm
          submitLabel="Create product"
          onSubmit={async (data) => {
            await createProduct(data);
            window.location.reload();
          }}
        />
      </div>

      {/* 🔍 BUSCADOR */}
      <SearchInput value={search} onChange={setSearch} />

      {/* ⏳ ESTADOS */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* 📦 LISTADO */}
      {!loading && !error && <ProductList products={products} />}
    </main>
  );
}
