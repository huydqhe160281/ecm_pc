import Link from "next/link"
import { Button } from "@/components/shared/common/button"
import { Card, CardContent } from "@/components/shared/common/card"
import { Badge } from "@/components/shared/common/badge"
import { Cpu, HardDrive, Monitor, Zap, Shield, Headphones, TrendingUp, Flame } from "lucide-react"

export default function HomePage() {
  const categories = [
    { name: "Processors", icon: Cpu, href: "/products?category=cpu" },
    { name: "Graphics Cards", icon: Monitor, href: "/products?category=gpu" },
    { name: "Storage", icon: HardDrive, href: "/products?category=storage" },
    { name: "Power Supplies", icon: Zap, href: "/products?category=psu" },
    { name: "Cooling", icon: Shield, href: "/products?category=cooling" },
    { name: "Peripherals", icon: Headphones, href: "/products?category=peripherals" },
  ]

  const bestsellers = [
    {
      name: "AMD Ryzen 7 7800X3D",
      price: 449.99,
      originalPrice: 499.99,
      category: "Processor",
      image: "/amd-ryzen-processor.jpg",
      sales: 1250,
      discount: 10,
    },
    {
      name: "NVIDIA RTX 4070 Ti",
      price: 799.99,
      originalPrice: 899.99,
      category: "Graphics Card",
      image: "/nvidia-graphics-card.jpg",
      sales: 980,
      discount: 11,
    },
    {
      name: "Corsair Vengeance DDR5 32GB",
      price: 129.99,
      originalPrice: 159.99,
      category: "Memory",
      image: "/ram-modules.jpg",
      sales: 1450,
      discount: 19,
    },
    {
      name: "Samsung 990 PRO 2TB",
      price: 179.99,
      originalPrice: 229.99,
      category: "Storage",
      image: "/ssd-storage.jpg",
      sales: 2100,
      discount: 22,
    },
  ]

  const featured = [
    { name: "AMD Ryzen 9 7950X", price: 549.99, category: "Processor", image: "/amd-ryzen-processor.jpg" },
    { name: "NVIDIA RTX 4080", price: 1199.99, category: "Graphics Card", image: "/nvidia-graphics-card.jpg" },
    { name: "Samsung 990 PRO 2TB", price: 189.99, category: "Storage", image: "/ssd-storage.jpg" },
  ]

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Flame className="h-6 w-6 animate-pulse" />
              <div>
                <p className="font-bold text-lg">Flash Sale - Up to 40% Off!</p>
                <p className="text-sm opacity-90">Limited time offer on selected gaming components</p>
              </div>
            </div>
            <Button asChild variant="secondary" size="lg" className="font-bold">
              <Link href="/deals">Shop Deals</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">Build Your Dream PC</h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Premium computer components and custom PC building services. Expert guidance, competitive prices, and
              quality guaranteed.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="text-lg">
                <Link href="/pc-builder">Start Building</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg bg-transparent">
                <Link href="/products">Browse Components</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Link key={category.name} href={category.href}>
                  <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer h-full">
                    <CardContent className="flex flex-col items-center justify-center p-6 gap-3">
                      <Icon className="h-10 w-10 text-primary" />
                      <span className="text-sm font-semibold text-center">{category.name}</span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="h-8 w-8 text-primary" />
                <h2 className="text-3xl md:text-4xl font-bold">Best Sellers</h2>
              </div>
              <p className="text-muted-foreground">Most popular choices by our customers</p>
            </div>
            <Button asChild variant="ghost">
              <Link href="/products?sort=bestselling">View All</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((product) => (
              <Card key={product.name} className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="relative">
                  <div className="aspect-square relative bg-muted">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  {product.discount && (
                    <Badge className="absolute top-3 right-3 bg-red-600 hover:bg-red-700">-{product.discount}%</Badge>
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Flame className="h-3 w-3" />
                    {product.sales} sold
                  </div>
                </div>
                <CardContent className="p-5">
                  <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                  <h3 className="text-lg font-bold mb-3 line-clamp-2">{product.name}</h3>
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                      )}
                    </div>
                    <Button asChild className="w-full">
                      <Link href={`/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`}>Add to Cart</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Products</h2>
            <Button asChild variant="ghost">
              <Link href="/products">View All</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product) => (
              <Card key={product.name} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
                  <h3 className="text-xl font-bold mb-3">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">${product.price}</span>
                    <Button asChild>
                      <Link href={`/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PC Builder CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Custom PC Builder</h2>
            <p className="text-lg md:text-xl mb-8 leading-relaxed opacity-90">
              Use our interactive PC builder tool to configure your perfect gaming or workstation PC. Get real-time
              compatibility checks and performance estimates.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg">
              <Link href="/pc-builder">Launch PC Builder</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground leading-relaxed">
                All components backed by manufacturer warranty and our quality assurance
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fast Shipping</h3>
              <p className="text-muted-foreground leading-relaxed">
                Same-day dispatch on orders placed before 3 PM, delivery in 2-3 days
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Headphones className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Support</h3>
              <p className="text-muted-foreground leading-relaxed">
                Technical support from PC building experts available 7 days a week
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
