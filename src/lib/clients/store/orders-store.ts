"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type OrderItem = {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

export type Order = {
  id: string
  orderNumber: string
  customer: {
    name: string
    email: string
    phone: string
    address: string
  }
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentMethod: string
  createdAt: string
}

type OrdersStore = {
  orders: Order[]
  addOrder: (order: Omit<Order, "id" | "orderNumber" | "createdAt">) => void
  updateOrderStatus: (id: string, status: Order["status"]) => void
  getOrder: (id: string) => Order | undefined
}

// Initial mock orders
const INITIAL_ORDERS: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-001",
    customer: {
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 234 567 8900",
      address: "123 Main St, New York, NY 10001",
    },
    items: [
      {
        id: "3",
        name: "NVIDIA RTX 4080",
        price: 1199.99,
        quantity: 1,
        image: "/nvidia-graphics-card.jpg",
      },
    ],
    subtotal: 1199.99,
    shipping: 15.0,
    tax: 96.0,
    total: 1310.99,
    status: "delivered",
    paymentMethod: "Credit Card",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    orderNumber: "ORD-002",
    customer: {
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+1 234 567 8901",
      address: "456 Oak Ave, Los Angeles, CA 90001",
    },
    items: [
      {
        id: "2",
        name: "AMD Ryzen 9 7950X",
        price: 549.99,
        quantity: 1,
        image: "/amd-ryzen-processor.jpg",
      },
      {
        id: "4",
        name: "Samsung 990 PRO 2TB",
        price: 189.99,
        quantity: 2,
        image: "/ssd-storage.jpg",
      },
    ],
    subtotal: 929.97,
    shipping: 15.0,
    tax: 74.4,
    total: 1019.37,
    status: "processing",
    paymentMethod: "PayPal",
    createdAt: "2024-01-20T14:20:00Z",
  },
  {
    id: "3",
    orderNumber: "ORD-003",
    customer: {
      name: "Bob Johnson",
      email: "bob@example.com",
      phone: "+1 234 567 8902",
      address: "789 Pine Rd, Chicago, IL 60601",
    },
    items: [
      {
        id: "1",
        name: "Intel Core i9-13900K",
        price: 589.99,
        quantity: 1,
        image: "/intel-processor.png",
      },
    ],
    subtotal: 589.99,
    shipping: 15.0,
    tax: 47.2,
    total: 652.19,
    status: "pending",
    paymentMethod: "Credit Card",
    createdAt: "2024-01-22T09:15:00Z",
  },
  {
    id: "4",
    orderNumber: "ORD-004",
    customer: {
      name: "Alice Williams",
      email: "alice@example.com",
      phone: "+1 234 567 8903",
      address: "321 Elm St, Houston, TX 77001",
    },
    items: [
      {
        id: "4",
        name: "Samsung 990 PRO 2TB",
        price: 189.99,
        quantity: 1,
        image: "/ssd-storage.jpg",
      },
    ],
    subtotal: 189.99,
    shipping: 15.0,
    tax: 15.2,
    total: 220.19,
    status: "shipped",
    paymentMethod: "Debit Card",
    createdAt: "2024-01-23T16:45:00Z",
  },
]

export const useOrdersStore = create<OrdersStore>()(
  persist(
    (set, get) => ({
      orders: INITIAL_ORDERS,
      addOrder: (order) =>
        set((state) => ({
          orders: [
            {
              ...order,
              id: Date.now().toString(),
              orderNumber: `ORD-${String(state.orders.length + 1).padStart(3, "0")}`,
              createdAt: new Date().toISOString(),
            },
            ...state.orders,
          ],
        })),
      updateOrderStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
      getOrder: (id) => get().orders.find((o) => o.id === id),
    }),
    {
      name: "orders-storage",
    },
  ),
)
