"use client";

import { AdminLayout } from "@/components/shared/layout/admin-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/shared/common/card";
import { Users } from "lucide-react";

export default function AdminCustomersPage() {
  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Customers</h1>
          <p className="text-muted-foreground">
            View and manage customer accounts
          </p>
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Users className="h-16 w-16 text-muted-foreground mb-4" />
            <CardTitle className="mb-2">Customer Management</CardTitle>
            <CardDescription>This feature is coming soon</CardDescription>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
