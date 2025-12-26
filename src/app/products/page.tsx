"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/shared/common/card"
import { Button } from "@/components/shared/common/button"
import { Badge } from "@/components/shared/common/badge"
import { Checkbox } from "@/components/shared/common/checkbox"
import { Label } from "@/components/shared/common/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/common/select"
import { Slider } from "@/components/shared/common/slider"
import { ShoppingCart, Star } from "lucide-react"

type Product = {
  id: string
  name: string
  price: number
  category: string
  brand: string
  rating: number
  reviews: number
  inStock: boolean
  image: string
  specs: string[]
}

const products: Product[] = [
  {
    id: "1",
    name: "AMD Ryzen 9 7950X",
    price: 549.99,
    category: "cpu",
    brand: "AMD",
    rating: 4.8,
    reviews: 342,
    inStock: true,
    image: "/amd-ryzen-processor.jpg",
    specs: ["16 Cores", "32 Threads", "5.7 GHz Boost"],
  },
  {
    id: "2",
    name: "Intel Core i9-14900K",
    price: 589.99,
    category: "cpu",
    brand: "Intel",
    rating: 4.7,
    reviews: 278,
    inStock: true,
    image: "/intel-processor.png",
    specs: ["24 Cores", "32 Threads", "6.0 GHz Boost"],
  },
  {
    id: "3",
    name: "NVIDIA RTX 4080",
    price: 1199.99,
    category: "gpu",
    brand: "NVIDIA",
    rating: 4.9,
    reviews: 521,
    inStock: true,
    image: "/nvidia-graphics-card.jpg",
    specs: ["16GB GDDR6X", "Ray Tracing", "DLSS 3"],
  },
  {
    id: "4",
    name: "AMD Radeon RX 7900 XTX",
    price: 999.99,
    category: "gpu",
    brand: "AMD",
    rating: 4.6,
    reviews: 189,
    inStock: true,
    image: "/amd-graphics-card.jpg",
    specs: ["24GB GDDR6", "Ray Tracing", "FSR 3"],
  },
  {
    id: "5",
    name: "Samsung 990 PRO 2TB",
    price: 189.99,
    category: "storage",
    brand: "Samsung",
    rating: 4.8,
    reviews: 1024,
    inStock: true,
    image: "/ssd-storage.jpg",
    specs: ["7,450 MB/s Read", "6,900 MB/s Write", "NVMe Gen 4"],
  },
  {
    id: "6",
    name: "WD Black SN850X 1TB",
    price: 129.99,
    category: "storage",
    brand: "Western Digital",
    rating: 4.7,
    reviews: 856,
    inStock: true,
    image: "/nvme-ssd.jpg",
    specs: ["7,300 MB/s Read", "6,300 MB/s Write", "NVMe Gen 4"],
  },
  {
    id: "7",
    name: "Corsair RM1000x",
    price: 179.99,
    category: "psu",
    brand: "Corsair",
    rating: 4.9,
    reviews: 445,
    inStock: true,
    image: "/electronic-power-supply.png",
    specs: ["1000W", "80+ Gold", "Fully Modular"],
  },
  {
    id: "8",
    name: "NZXT Kraken X63",
    price: 149.99,
    category: "cooling",
    brand: "NZXT",
    rating: 4.7,
    reviews: 623,
    inStock: false,
    image: "/liquid-cooler.jpg",
    specs: ["280mm Radiator", "RGB Lighting", "Quiet Operation"],
  },
]

export default function ProductsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [sortBy, setSortBy] = useState("featured")

  const categories = [
    { id: "cpu", label: "Processors" },
    { id: "gpu", label: "Graphics Cards" },
    { id: "storage", label: "Storage" },
    { id: "psu", label: "Power Supplies" },
    { id: "cooling", label: "Cooling" },
    { id: "peripherals", label: "Peripherals" },
  ]

  const brands = ["AMD", "Intel", "NVIDIA", "Samsung", "Western Digital", "Corsair", "NZXT"]

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))
  }

  const filteredProducts = products
    .filter((p) => selectedCategories.length === 0 || selectedCategories.includes(p.category))
    .filter((p) => selectedBrands.length === 0 || selectedBrands.includes(p.brand))
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price
      if (sortBy === "price-high") return b.price - a.price
      if (sortBy === "rating") return b.rating - a.rating
      return 0
    })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Computer Components</h1>
        <p className="text-muted-foreground text-lg">Browse our selection of premium PC parts and accessories</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold">Filters</h2>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Categories */}
              <div>
                <h3 className="font-semibold mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center gap-2">
                      <Checkbox
                        id={category.id}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={() => toggleCategory(category.id)}
                      />
                      <Label htmlFor={category.id} className="cursor-pointer">
                        {category.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div>
                <h3 className="font-semibold mb-3">Brand</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <div key={brand} className="flex items-center gap-2">
                      <Checkbox
                        id={brand}
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={() => toggleBrand(brand)}
                      />
                      <Label htmlFor={brand} className="cursor-pointer">
                        {brand}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold mb-3">Price Range</h3>
                <div className="space-y-4">
                  <Slider
                    min={0}
                    max={2000}
                    step={50}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => {
                  setSelectedCategories([])
                  setSelectedBrands([])
                  setPriceRange([0, 2000])
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        </aside>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </p>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <Link href={`/products/${product.id}`}>
                  <div className="aspect-square relative bg-muted">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="object-cover w-full h-full"
                    />
                    {!product.inStock && (
                      <Badge className="absolute top-2 right-2" variant="destructive">
                        Out of Stock
                      </Badge>
                    )}
                  </div>
                </Link>
                <CardContent className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold mb-1 hover:text-primary transition-colors">{product.name}</h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mb-3">{product.specs.join(" • ")}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">${product.price}</span>
                    <Button size="sm" disabled={!product.inStock}>
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-lg text-muted-foreground mb-4">No products match your filters</p>
              <Button
                variant="outline"
                className="bg-transparent"
                onClick={() => {
                  setSelectedCategories([])
                  setSelectedBrands([])
                  setPriceRange([0, 2000])
                }}
              >
                Clear All Filters
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
