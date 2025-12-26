"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type Product = {
  id: string
  name: string
  category: string
  price: number
  stock: number
  image: string
  description: string
  specs?: Record<string, string>
  status: "active" | "inactive"
  createdAt: string
}

type ProductsStore = {
  products: Product[]
  addProduct: (product: Omit<Product, "id" | "createdAt">) => void
  updateProduct: (id: string, updates: Partial<Product>) => void
  deleteProduct: (id: string) => void
  getProduct: (id: string) => Product | undefined
}

// Initial mock products
const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Intel Core i9-13900K",
    category: "cpu",
    price: 589.99,
    stock: 45,
    image: "/intel-processor.png",
    description: "24-core processor with up to 5.8 GHz max turbo frequency",
    specs: { cores: "24", threads: "32", socket: "LGA1700" },
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "AMD Ryzen 9 7950X",
    category: "cpu",
    price: 549.99,
    stock: 32,
    image: "/amd-ryzen-processor.jpg",
    description: "16-core, 32-thread processor with 5.7 GHz boost",
    specs: { cores: "16", threads: "32", socket: "AM5" },
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "NVIDIA RTX 4080",
    category: "gpu",
    price: 1199.99,
    stock: 18,
    image: "/nvidia-graphics-card.jpg",
    description: "High-performance graphics card with 16GB GDDR6X",
    specs: { memory: "16GB GDDR6X", "cuda cores": "9728" },
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Samsung 990 PRO 2TB",
    category: "storage",
    price: 189.99,
    stock: 67,
    image: "/ssd-storage.jpg",
    description: "PCIe 4.0 NVMe SSD with 7,450 MB/s read speed",
    specs: { capacity: "2TB", interface: "PCIe 4.0", "read speed": "7,450 MB/s" },
    status: "active",
    createdAt: new Date().toISOString(),
  },
]

export const useProductsStore = create<ProductsStore>()(
  persist(
    (set, get) => ({
      products: INITIAL_PRODUCTS,
      addProduct: (product) =>
        set((state) => ({
          products: [
            ...state.products,
            {
              ...product,
              id: Date.now().toString(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      getProduct: (id) => get().products.find((p) => p.id === id),
    }),
    {
      name: "products-storage",
    },
  ),
)
