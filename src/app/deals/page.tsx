import Link from "next/link"
import { Button } from "@/components/shared/common/button"
import { Card, CardContent } from "@/components/shared/common/card"
import { Badge } from "@/components/shared/common/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/common/tabs"
import { Clock, Flame, Zap, Tag } from "lucide-react"

export const metadata = {
  title: "Special Deals & Offers | BuildTech",
  description: "Find the best deals on computer components. Flash sales, clearance items, and exclusive offers.",
}

export default function DealsPage() {
  const flashDeals = [
    {
      id: 1,
      name: "AMD Ryzen 7 7800X3D",
      category: "Processor",
      image: "/amd-ryzen-processor.jpg",
      price: 399.99,
      originalPrice: 499.99,
      discount: 20,
      stock: 15,
      endsIn: "2h 45m",
    },
    {
      id: 2,
      name: "NVIDIA RTX 4070 Super",
      category: "Graphics Card",
      image: "/nvidia-graphics-card.jpg",
      price: 649.99,
      originalPrice: 799.99,
      discount: 19,
      stock: 8,
      endsIn: "2h 45m",
    },
    {
      id: 3,
      name: "Corsair RM850x PSU",
      category: "Power Supply",
      image: "/electronic-power-supply.png",
      price: 119.99,
      originalPrice: 159.99,
      discount: 25,
      stock: 22,
      endsIn: "2h 45m",
    },
  ]

  const weeklyDeals = [
    {
      id: 4,
      name: "Samsung 990 PRO 2TB NVMe",
      category: "Storage",
      image: "/nvme-ssd.jpg",
      price: 179.99,
      originalPrice: 229.99,
      discount: 22,
    },
    {
      id: 5,
      name: "Corsair Vengeance DDR5 32GB",
      category: "Memory",
      image: "/ram-modules.jpg",
      price: 129.99,
      originalPrice: 169.99,
      discount: 24,
    },
    {
      id: 6,
      name: "NZXT Kraken 360mm AIO",
      category: "Cooling",
      image: "/liquid-cooler.jpg",
      price: 159.99,
      originalPrice: 199.99,
      discount: 20,
    },
    {
      id: 7,
      name: "Lian Li O11 Dynamic Case",
      category: "Case",
      image: "/computer-case.jpg",
      price: 139.99,
      originalPrice: 179.99,
      discount: 22,
    },
  ]

  const clearance = [
    {
      id: 8,
      name: "Intel Core i7-12700K",
      category: "Processor",
      image: "/intel-processor.png",
      price: 279.99,
      originalPrice: 409.99,
      discount: 32,
    },
    {
      id: 9,
      name: "AMD Radeon RX 7700 XT",
      category: "Graphics Card",
      image: "/amd-graphics-card.jpg",
      price: 399.99,
      originalPrice: 549.99,
      discount: 27,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Flame className="h-12 w-12 animate-pulse" />
              <h1 className="text-5xl font-bold">Hot Deals</h1>
            </div>
            <p className="text-xl opacity-90 leading-relaxed">
              Limited time offers on top gaming components. Save up to 40% on selected items!
            </p>
          </div>
        </div>
      </section>

      {/* Deals Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="flash" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="flash" className="gap-2">
                <Zap className="h-4 w-4" />
                Flash Sale
              </TabsTrigger>
              <TabsTrigger value="weekly" className="gap-2">
                <Tag className="h-4 w-4" />
                Weekly Deals
              </TabsTrigger>
              <TabsTrigger value="clearance" className="gap-2">
                <Flame className="h-4 w-4" />
                Clearance
              </TabsTrigger>
            </TabsList>

            <TabsContent value="flash" className="space-y-8">
              <div className="bg-red-100 dark:bg-red-950 border border-red-300 dark:border-red-800 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-red-600 dark:text-red-400" />
                  <div>
                    <p className="font-bold text-red-900 dark:text-red-100">Flash Sale Ending Soon!</p>
                    <p className="text-sm text-red-700 dark:text-red-300">Hurry! Limited quantities available</p>
                  </div>
                </div>
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">2:45:32</div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {flashDeals.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all">
                    <div className="relative">
                      <div className="aspect-square bg-muted">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <Badge className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-lg px-3 py-1">
                        -{product.discount}%
                      </Badge>
                      <div className="absolute bottom-3 left-3 bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                        <Zap className="h-3 w-3" />
                        Only {product.stock} left!
                      </div>
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                        <h3 className="text-xl font-bold">{product.name}</h3>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-primary">${product.price}</span>
                        <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
                      </div>
                      <Button asChild className="w-full" size="lg">
                        <Link href={`/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`}>
                          Grab This Deal
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="weekly" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">This Week's Best Deals</h2>
                <p className="text-muted-foreground">Valid until Sunday, 11:59 PM</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {weeklyDeals.map((product) => (
                  <Card
                    key={product.id}
                    className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
                  >
                    <div className="relative">
                      <div className="aspect-square bg-muted">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <Badge className="absolute top-3 right-3 bg-green-600 hover:bg-green-700">
                        Save ${(product.originalPrice - product.price).toFixed(2)}
                      </Badge>
                    </div>
                    <CardContent className="p-5">
                      <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                      <h3 className="text-lg font-bold mb-3 line-clamp-2">{product.name}</h3>
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-2xl font-bold text-primary">${product.price}</span>
                        <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                      </div>
                      <Button asChild className="w-full">
                        <Link href={`/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`}>View Deal</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="clearance" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Clearance Sale</h2>
                <p className="text-muted-foreground">Last chance to grab these amazing deals - while stocks last!</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {clearance.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all">
                    <div className="flex gap-6 p-6">
                      <div className="relative flex-shrink-0 w-48 h-48">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <Badge className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-base px-2 py-1">
                          -{product.discount}%
                        </Badge>
                      </div>
                      <div className="flex flex-col justify-between flex-1">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
                          <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            Final clearance - Limited stock available
                          </p>
                        </div>
                        <div>
                          <div className="flex items-baseline gap-2 mb-4">
                            <span className="text-3xl font-bold text-primary">${product.price}</span>
                            <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                          </div>
                          <Button asChild className="w-full" size="lg">
                            <Link href={`/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`}>Buy Now</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
