"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"

const categories = [
  { id: "all", name: "All" },
  { id: "tools", name: "Tools" },
  { id: "electronics", name: "Electronics" },
  { id: "camping", name: "Camping" },
  { id: "party", name: "Party Gear" },
  { id: "sports", name: "Sports" },
  { id: "kitchen", name: "Kitchen" },
]

const nearbyItems = [
    { id: 1, title: "Power Drill", price: 5, image: "https://cdn.thewirecutter.com/wp-content/media/2022/10/drill-2048px-6255.jpg?auto=webp&quality=75&width=1024", category: "tools" },
    { id: 2, title: "DSLR Camera", price: 15, image: "https://jmau.imgix.net/media/catalog/product/8/5/850dkis-canon-eos-850d-digital-slr-camera-18-55mm-lens-kit-2.jpg?auto=compress&auto=format&fill-color=FFFFFF&fit=fill&fill=solid&w=496&h=279", category: "electronics" },
    { id: 3, title: "Camping Tent", price: 12, image: "https://tetongear.com/cdn/shop/files/2006yl-teton-sports-mountain-ultra-tents-orange-2-person-38038900015342_500f1929-85cf-47d9-9be6-9b938be1f985.jpg?v=1740933735", category: "camping" },
  {
    id: 4,
    title: "Bluetooth Speaker",
    price: 8,
      image: "https://m.media-amazon.com/images/I/71Bi2xAq7YL._AC_UF894,1000_QL80_.jpg",
    category: "electronics",
  },
]

const popularItems = [
    { id: 5, title: "HD Projector", price: 20, image: "https://media.power-cdn.net/images/h-5a02bd57ac4178e2313eed2357478f23/products/864957/864957_1_600x600_w_g.webp", category: "electronics" },
    { id: 6, title: "Electric Bike", price: 25, image: "https://www.helkamavelox.fi/app/uploads/2024/12/HSE1048M-HL-C_01_fullHD-768x523.jpg.webp", category: "sports" },
    { id: 7, title: "Kayak", price: 18, image: "https://www.vesiurheilu.fi/cdn/shop/files/smart_3.png?v=1747035432&width=1080", category: "sports" },
    { id: 8, title: "Portable Grill", price: 10, image: "https://assets.epicurious.com/photos/62606216b597bded1941ed68/16:9/w_2560%2Cc_limit/the-best-portable-grills_HERO_JD_Final_042022_7862_VOG_final.jpg", category: "kitchen" },
]

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const { theme, setTheme } = useTheme()

  const filteredNearbyItems = nearbyItems.filter(
    (item) =>
      (selectedCategory === "all" || item.category === selectedCategory) &&
      item.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredPopularItems = popularItems.filter(
    (item) =>
      (selectedCategory === "all" || item.category === selectedCategory) &&
      item.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-primary">Jaettavat</h1>
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                      {theme && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}

          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search items to rent..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Categories</h2>
          <div className="flex overflow-x-auto pb-2 gap-2">
            {categories.map((category) => (
              <Badge
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className="cursor-pointer whitespace-nowrap"
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Badge>
            ))}
          </div>
        </div>

        {/* Near You Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-3">Near You</h2>
          <div className="grid grid-cols-2 gap-4">
            {filteredNearbyItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <Link href={`/item/${item.id}`}>
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={200}
                    height={150}
                            className="w-full aspect-[4/3] object-contain p-2 bg-white"

                  />
                  <CardContent className="p-3">
                    <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-primary font-semibold">€{item.price} / day</p>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Popular This Week */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Popular This Week</h2>
          <div className="grid grid-cols-2 gap-4">
            {filteredPopularItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <Link href={`/item/${item.id}`}>
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={200}
                    height={150}
                            className="w-full aspect-[4/3] object-contain p-2 bg-white"

                  />
                  <CardContent className="p-3">
                    <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-primary font-semibold">€{item.price} / day</p>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <BottomNavigation currentPage="home" />
    </div>
  )
}
