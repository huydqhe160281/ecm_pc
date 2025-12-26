import Link from "next/link"
import { Button } from "@/components/shared/common/button"
import { Card, CardContent } from "@/components/shared/common/card"
import { CheckCircle2, Package, Truck, Mail } from "lucide-react"

export default function OrderConfirmationPage() {
  // Mock order data - in a real app, this would come from the order placed
  const orderNumber = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
  const estimatedDelivery = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Thank you for your purchase. Your order has been successfully placed.
          </p>

          <div className="bg-muted/50 rounded-lg p-6 mb-8">
            <p className="text-sm text-muted-foreground mb-1">Order Number</p>
            <p className="text-2xl font-bold">{orderNumber}</p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <Mail className="h-8 w-8 text-primary flex-shrink-0" />
              <div className="text-left">
                <p className="font-medium">Confirmation Email Sent</p>
                <p className="text-sm text-muted-foreground">Check your inbox for order details</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <Package className="h-8 w-8 text-primary flex-shrink-0" />
              <div className="text-left">
                <p className="font-medium">Order Processing</p>
                <p className="text-sm text-muted-foreground">We're preparing your items for shipment</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <Truck className="h-8 w-8 text-primary flex-shrink-0" />
              <div className="text-left">
                <p className="font-medium">Estimated Delivery</p>
                <p className="text-sm text-muted-foreground">{estimatedDelivery}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg">
              <Link href="/products">Continue Shopping</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
