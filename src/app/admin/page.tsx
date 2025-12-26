"use client";

import { AdminLayout } from "@/components/shared/layout/admin-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/common/card";
import {
  DollarSign,
  Package,
  ShoppingCart,
  TrendingUp,
  Users,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

export default function AdminDashboardPage() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      trend: "up",
      icon: DollarSign,
      description: "from last month",
    },
    {
      title: "Orders",
      value: "2,345",
      change: "+15.3%",
      trend: "up",
      icon: ShoppingCart,
      description: "from last month",
    },
    {
      title: "Products",
      value: "1,234",
      change: "+5.2%",
      trend: "up",
      icon: Package,
      description: "total active products",
    },
    {
      title: "Customers",
      value: "8,492",
      change: "+12.8%",
      trend: "up",
      icon: Users,
      description: "total registered",
    },
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "John Doe",
      product: "RTX 4080",
      amount: 1199.99,
      status: "Completed",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      product: "AMD Ryzen 9",
      amount: 549.99,
      status: "Processing",
    },
    {
      id: "ORD-003",
      customer: "Bob Johnson",
      product: "Custom PC Build",
      amount: 2499.99,
      status: "Pending",
    },
    {
      id: "ORD-004",
      customer: "Alice Williams",
      product: "Samsung 990 PRO",
      amount: 189.99,
      status: "Completed",
    },
    {
      id: "ORD-005",
      customer: "Charlie Brown",
      product: "Corsair RAM 32GB",
      amount: 159.99,
      status: "Shipped",
    },
  ];

  const topProducts = [
    { name: "NVIDIA RTX 4080", sales: 342, revenue: "$410,158" },
    { name: "AMD Ryzen 9 7950X", sales: 289, revenue: "$158,897" },
    { name: "Samsung 990 PRO 2TB", sales: 567, revenue: "$107,723" },
    { name: "Corsair Vengeance RGB", sales: 423, revenue: "$67,680" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div>
          <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-muted-foreground text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className="text-muted-foreground h-5 w-5" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="mt-1 flex items-center gap-1">
                    {stat.trend === "up" ? (
                      <ArrowUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      {stat.description}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>
                Latest orders from your customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between border-b py-3 last:border-0"
                  >
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-muted-foreground text-sm">
                        {order.product}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${order.amount}</p>
                      <span
                        className={`rounded-full px-2 py-1 text-xs ${
                          order.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : order.status === "Processing"
                              ? "bg-blue-100 text-blue-700"
                              : order.status === "Shipped"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle>Top Products</CardTitle>
              <CardDescription>
                Best selling products this month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-muted-foreground text-sm">
                        {product.sales} sales
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{product.revenue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sales Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
            <CardDescription>Monthly sales performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 flex h-64 items-center justify-center rounded-lg">
              <div className="text-muted-foreground text-center">
                <TrendingUp className="mx-auto mb-2 h-12 w-12" />
                <p>Sales chart visualization would go here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
