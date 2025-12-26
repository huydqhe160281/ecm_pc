"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type AdminUser = {
  id: string
  email: string
  name: string
  role: "admin" | "super-admin"
}

type AdminStore = {
  user: AdminUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

// Mock admin credentials (in production, this would be in a database)
const MOCK_ADMINS = [
  { id: "1", email: "admin@buildtech.com", password: "admin123", name: "Admin User", role: "admin" as const },
  {
    id: "2",
    email: "superadmin@buildtech.com",
    password: "super123",
    name: "Super Admin",
    role: "super-admin" as const,
  },
]

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500))

        const admin = MOCK_ADMINS.find((a) => a.email === email && a.password === password)

        if (admin) {
          const { password: _, ...adminData } = admin
          set({ user: adminData, isAuthenticated: true })
          return { success: true }
        }

        return { success: false, error: "Invalid email or password" }
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: "admin-storage",
    },
  ),
)
