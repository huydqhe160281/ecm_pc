"use client"

import Link from "next/link"
import { Button } from "@/components/shared/common/button"
import { Card, CardContent } from "@/components/shared/common/card"
import { Badge } from "@/components/shared/common/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/common/tabs"
import { Star, ShoppingCart, Heart, Share2, Check, Truck, Shield, ArrowLeft } from "lucide-react"
import { useCartStore } from "@/lib/clients/store/cart-store"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const addItem = useCartStore((state) => state.addItem)

  // Mock product data - in a real app, fetch by ID
  const product = {
    id,
    name: "AMD Ryzen 9 7950X",
    price: 549.99,
    category: "Processor",
    brand: "AMD",
    rating: 4.8,
    reviews: 342,
    inStock: true,
    image: "/amd-ryzen-processor.jpg",
    images: ["/amd-ryzen-processor.jpg", "/processor-angle.jpg"],
    description:
      "The AMD Ryzen 9 7950X is a powerhouse processor designed for enthusiasts and professionals. With 16 cores and 32 threads, it delivers exceptional performance for gaming, content creation, and heavy multitasking.",
    specs: {
      "Core Count": "16",
      Threads: "32",
      "Base Clock": "4.5 GHz",
      "Boost Clock": "5.7 GHz",
      TDP: "170W",
      Socket: "AM5",
      "L3 Cache": "64MB",
      "Memory Support": "DDR5-5200",
    },
    features: [
      "AMD 3D V-Cache Technology",
      "PCIe 5.0 Support",
      "Integrated Graphics",
      "Precision Boost Overdrive",
      "AMD StoreMI Technology",
    ],
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </Button>

      <div className="grid lg:grid-cols-2 gap-12 mb-12">
        {/* Product Images */}
        <div>
          <div className="aspect-square relative bg-muted rounded-lg overflow-hidden mb-4">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="object-cover w-full h-full" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((img, i) => (
              <div
                key={i}
                className="aspect-square relative bg-muted rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-primary"
              >
                <img
                  src={img || "/placeholder.svg"}
                  alt={`${product.name} ${i + 1}`}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <Badge variant="secondary" className="mb-2">
              {product.category}
            </Badge>
            <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <span className="font-medium">{product.rating}</span>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-4xl font-bold">${product.price}</span>
              {product.inStock ? (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  <Check className="h-3 w-3 mr-1" />
                  In Stock
                </Badge>
              ) : (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          <div className="flex gap-3 mb-6">
            <Button size="lg" className="flex-1" disabled={!product.inStock} onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent">
              <Heart className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">On orders over $100</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">3 Year Warranty</p>
                  <p className="text-sm text-muted-foreground">Manufacturer warranty included</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Product Details Tabs */}
      <Tabs defaultValue="specs" className="mb-12">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="specs">Specifications</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>
        <TabsContent value="specs" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b last:border-0">
                    <span className="font-medium">{key}</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="features" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-center text-muted-foreground py-8">Reviews coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
