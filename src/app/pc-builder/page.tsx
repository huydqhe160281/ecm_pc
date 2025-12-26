"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/shared/common/card"
import { Button } from "@/components/shared/common/button"
import { Badge } from "@/components/shared/common/badge"
import { Alert, AlertDescription } from "@/components/shared/common/alert"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/shared/common/dialog"
import { Cpu, Monitor, HardDrive, Zap, Fan, MemoryStick, Box, Plus, X, AlertCircle, CheckCircle2 } from "lucide-react"

type Component = {
  id: string
  name: string
  price: number
  wattage?: number
  image: string
}

type BuildSlot = {
  id: string
  name: string
  icon: any
  required: boolean
  component: Component | null
}

const availableComponents: Record<string, Component[]> = {
  cpu: [
    {
      id: "cpu1",
      name: "AMD Ryzen 9 7950X",
      price: 549.99,
      wattage: 170,
      image: "/amd-ryzen-processor.jpg",
    },
    {
      id: "cpu2",
      name: "Intel Core i9-14900K",
      price: 589.99,
      wattage: 253,
      image: "/intel-processor.png",
    },
  ],
  gpu: [
    {
      id: "gpu1",
      name: "NVIDIA RTX 4080",
      price: 1199.99,
      wattage: 320,
      image: "/nvidia-graphics-card.jpg",
    },
    {
      id: "gpu2",
      name: "AMD Radeon RX 7900 XTX",
      price: 999.99,
      wattage: 355,
      image: "/amd-graphics-card.jpg",
    },
  ],
  storage: [
    {
      id: "storage1",
      name: "Samsung 990 PRO 2TB",
      price: 189.99,
      wattage: 5,
      image: "/ssd-storage.jpg",
    },
    {
      id: "storage2",
      name: "WD Black SN850X 1TB",
      price: 129.99,
      wattage: 5,
      image: "/nvme-ssd.jpg",
    },
  ],
  psu: [
    {
      id: "psu1",
      name: "Corsair RM1000x (1000W)",
      price: 179.99,
      image: "/electronic-power-supply.png",
    },
    { id: "psu2", name: "EVGA SuperNOVA 850W", price: 149.99, image: "/electronic-power-supply.png" },
  ],
  cooling: [
    {
      id: "cooling1",
      name: "NZXT Kraken X63",
      price: 149.99,
      wattage: 10,
      image: "/liquid-cooler.jpg",
    },
    {
      id: "cooling2",
      name: "Noctua NH-D15",
      price: 109.99,
      wattage: 0,
      image: "/cpu-cooler.jpg",
    },
  ],
  ram: [
    {
      id: "ram1",
      name: "G.Skill Trident Z5 32GB DDR5",
      price: 159.99,
      wattage: 10,
      image: "/ram-modules.jpg",
    },
    {
      id: "ram2",
      name: "Corsair Vengeance 64GB DDR5",
      price: 279.99,
      wattage: 15,
      image: "/ram-modules.jpg",
    },
  ],
  case: [
    {
      id: "case1",
      name: "Lian Li O11 Dynamic",
      price: 159.99,
      image: "/computer-case.jpg",
    },
    { id: "case2", name: "NZXT H710i", price: 169.99, image: "/computer-case.jpg" },
  ],
}

export default function PCBuilderPage() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [build, setBuild] = useState<BuildSlot[]>([
    { id: "cpu", name: "Processor", icon: Cpu, required: true, component: null },
    { id: "gpu", name: "Graphics Card", icon: Monitor, required: true, component: null },
    { id: "storage", name: "Storage", icon: HardDrive, required: true, component: null },
    { id: "psu", name: "Power Supply", icon: Zap, required: true, component: null },
    { id: "cooling", name: "Cooling", icon: Fan, required: true, component: null },
    { id: "ram", name: "Memory", icon: MemoryStick, required: true, component: null },
    { id: "case", name: "Case", icon: Box, required: true, component: null },
  ])

  const selectComponent = (slotId: string, component: Component) => {
    setBuild((prev) => prev.map((slot) => (slot.id === slotId ? { ...slot, component } : slot)))
    setSelectedSlot(null)
  }

  const removeComponent = (slotId: string) => {
    setBuild((prev) => prev.map((slot) => (slot.id === slotId ? { ...slot, component: null } : slot)))
  }

  const totalPrice = build.reduce((sum, slot) => sum + (slot.component?.price || 0), 0)
  const totalWattage = build.reduce((sum, slot) => {
    if (slot.id === "psu") return sum
    return sum + (slot.component?.wattage || 0)
  }, 0)

  const psuWattage = build.find((s) => s.id === "psu")?.component?.name.match(/(\d+)W/)?.[1] || "0"
  const powerSufficient = Number.parseInt(psuWattage) >= totalWattage * 1.2

  const isComplete = build.filter((s) => s.required).every((s) => s.component)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">PC Builder</h1>
        <p className="text-muted-foreground text-lg">
          Build your custom PC by selecting components. We'll check compatibility for you.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Build Configuration */}
        <div className="lg:col-span-2 space-y-4">
          {build.map((slot) => {
            const Icon = slot.icon
            return (
              <Card key={slot.id} className={slot.required && !slot.component ? "border-muted-foreground/30" : ""}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${slot.component ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{slot.name}</h3>
                          {slot.required && <Badge variant="outline">Required</Badge>}
                        </div>
                        {slot.component ? (
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">{slot.component.name}</p>
                            <span className="text-sm font-medium">${slot.component.price}</span>
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">No component selected</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {slot.component ? (
                        <>
                          <Button variant="outline" size="sm" onClick={() => setSelectedSlot(slot.id)}>
                            Change
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => removeComponent(slot.id)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <Button onClick={() => setSelectedSlot(slot.id)}>
                          <Plus className="h-4 w-4 mr-2" />
                          Select
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Build Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 space-y-4">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-bold">Build Summary</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Components</span>
                    <span className="font-medium">
                      {build.filter((s) => s.component).length}/{build.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Total Price</span>
                    <span className="text-2xl font-bold">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Power Consumption</p>
                      <p className="text-sm text-muted-foreground">
                        {totalWattage}W / {psuWattage}W
                      </p>
                    </div>
                  </div>

                  {!powerSufficient && build.find((s) => s.id === "psu")?.component && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription className="text-sm">
                        Your PSU may not provide enough power. Recommended: {Math.ceil(totalWattage * 1.2)}W+
                      </AlertDescription>
                    </Alert>
                  )}

                  {isComplete && powerSufficient && (
                    <Alert className="bg-green-500/10 border-green-500/50 text-green-700 dark:text-green-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <AlertDescription className="text-sm">Your build is compatible!</AlertDescription>
                    </Alert>
                  )}
                </div>

                <Button className="w-full" size="lg" disabled={!isComplete || !powerSufficient}>
                  Add Build to Cart
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Save Build
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="p-6 text-sm space-y-2">
                <p className="font-medium">Need Help?</p>
                <p className="text-muted-foreground leading-relaxed">
                  Our PC building experts are available to help you choose the right components for your needs.
                </p>
                <Button variant="link" className="p-0 h-auto">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Component Selection Dialog */}
      <Dialog open={selectedSlot !== null} onOpenChange={() => setSelectedSlot(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Select {build.find((s) => s.id === selectedSlot)?.name || "Component"}</DialogTitle>
          </DialogHeader>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {selectedSlot &&
              availableComponents[selectedSlot]?.map((component) => (
                <Card
                  key={component.id}
                  className="cursor-pointer hover:shadow-lg transition-all hover:border-primary"
                  onClick={() => selectComponent(selectedSlot, component)}
                >
                  <div className="aspect-square relative bg-muted">
                    <img
                      src={component.image || "/placeholder.svg"}
                      alt={component.name}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{component.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">${component.price}</span>
                      {component.wattage !== undefined && (
                        <span className="text-sm text-muted-foreground">{component.wattage}W</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
