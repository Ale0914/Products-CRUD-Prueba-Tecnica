"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import {
  deleteProduct,
  updateProduct,
} from "@/services/products.api";
import { ProductForm } from "./ProductForm";

export function ProductCard({ product }: { product: Product }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div className="border rounded p-4">
        <ProductForm
          submitLabel="Update product"
          initialData={product}
          onSubmit={async (data) => {
            await updateProduct(product.id, data);
            setEditing(false);
            window.location.reload();
          }}
        />

        <button
          className="mt-2 text-sm text-gray-500"
          onClick={() => setEditing(false)}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="border rounded p-4 shadow">
      <div className="w-full aspect-[4/3] bg-gray-100 rounded overflow-hidden flex items-center justify-center mb-2">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <h3 className="font-bold">{product.name}</h3>
      <p>${product.price}</p>

      <div className="flex gap-3 mt-2">
        <button
          className="text-blue-600"
          onClick={() => setEditing(true)}
        >
          Edit
        </button>

        <button
          className="text-red-500"
          onClick={async () => {
            await deleteProduct(product.id);
            window.location.reload();
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
