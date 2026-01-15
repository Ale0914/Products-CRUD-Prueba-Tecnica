"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { productSchema } from "@/schemas/product.schema";

interface ProductFormProps {
  submitLabel: string;
  initialData?: Product;
  onSubmit: (data: Partial<Product>) => Promise<void>;
}

const DEFAULT_IMAGE = "https://picsum.photos/seed/product/400/300";

export function ProductForm({
  submitLabel,
  initialData,
  onSubmit,
}: ProductFormProps) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    price: initialData?.price?.toString() || "",
    description: initialData?.description || "",
    category: initialData?.category || "",
    image: initialData?.image || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <form
      className="
        max-w-2xl
        mx-auto
        rounded-xl
        p-6
        space-y-4
        bg-gradient-to-br
        from-[#0b102a]
        to-[#141a4f]
        text-white
        shadow-xl
      "
      onSubmit={async (e) => {
        e.preventDefault();
        setErrors({});

        const parsed = productSchema.safeParse({
          ...form,
          price: Number(form.price),
        });

        if (!parsed.success) {
          const fieldErrors: Record<string, string> = {};
          parsed.error.issues.forEach((err) => {
            const field = err.path[0] as string;
            fieldErrors[field] = err.message;
          });
          setErrors(fieldErrors);
          return;
        }

        await onSubmit({
          ...parsed.data,
          image: parsed.data.image || DEFAULT_IMAGE,
        });

        if (!initialData) {
          setForm({
            name: "",
            price: "",
            description: "",
            category: "",
            image: "",
          });
        }
      }}
    >
      <h2 className="text-xl font-semibold">{submitLabel}</h2>

      {/* Name */}
      <div>
        <input
          className="w-full rounded border border-white/20 bg-white/10 p-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        {errors.name && (
          <p className="text-red-400 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      {/* Price */}
      <div>
        <input
          className="w-full rounded border border-white/20 bg-white/10 p-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />
        {errors.price && (
          <p className="text-red-400 text-sm mt-1">{errors.price}</p>
        )}
      </div>

      {/* Category */}
      <div>
        <input
          className="w-full rounded border border-white/20 bg-white/10 p-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />
        {errors.category && (
          <p className="text-red-400 text-sm mt-1">
            {errors.category}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <textarea
          className="w-full rounded border border-white/20 bg-white/10 p-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Description"
          rows={3}
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
        {errors.description && (
          <p className="text-red-400 text-sm mt-1">
            {errors.description}
          </p>
        )}
      </div>

      {/* Image URL */}
      <div>
        <input
          className="w-full rounded border border-white/20 bg-white/10 p-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={(e) =>
            setForm({ ...form, image: e.target.value })
          }
        />
        {errors.image && (
          <p className="text-red-400 text-sm mt-1">{errors.image}</p>
        )}
      </div>

      {/* Image Preview */}
      <div className="mt-4 w-full rounded-lg border border-white/20 bg-white/5 p-3 flex justify-center">
        <img
          src={form.image || DEFAULT_IMAGE}
          alt="Preview"
          className="h-64 w-full object-contain rounded"
        />
      </div>

      <button className="mt-4 w-fit rounded bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 transition">
        {submitLabel}
      </button>
    </form>
  );
}
