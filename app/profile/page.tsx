"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, Star, Camera, MapPin, Calendar, Euro, Package, Clock, TrendingUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useLanguage } from "@/contexts/language-context"

const userItems = [
  {
    id: 1,
    title: "HD Projector",
    price: 20,
    image: "/placeholder.svg?height=80&width=80",
    status: "available",
    listedDate: "2 weeks ago",
    totalEarnings: 140,
    timesRented: 7,
  },
  {
    id: 2,
    title: "Electric Bike",
    price: 25,
    image: "/placeholder.svg?height=80&width=80",
    status: "rented",
    listedDate: "1 month ago",
    totalEarnings: 325,
    timesRented: 13,
  },
]

const userRentals = [
  {
    id: 1,
    title: "Power Drill",
    owner: "Mikko J.",
    image: "/placeholder.svg?height=80&width=80",
    status: "active",
    endDate: "Jun 15",
    totalPaid: 18.75,
    rating: null,
  },
  {
    id: 2,
    title: "DSLR Camera",
    owner: "Anna L.",
    image: "/placeholder.svg?height=80&width=80",
    status: "completed",
    endDate: "May 28",
    totalPaid: 45.5,
    rating: 5,
  },
]

const userStats = {
  totalEarnings: 465,
  totalSpent: 64.25,
  itemsListed: 2,
  itemsRented: 2,
  rating: 4.7,
  reviewCount: 23,
}

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("items")
  const { t } = useLanguage()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300">
            {t("available")}
          </Badge>
        )
      case "rented":
        return (
          <Badge className="bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900 dark:text-blue-300">
            {t("rented")}
          </Badge>
        )
      case "active":
        return (
          <Badge className="bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900 dark:text-orange-300">
            {t("active")}
          </Badge>
        )
      case "completed":
        return (
          <Badge className="bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300">
            {t("completed")}
          </Badge>
        )
      default:
        return null
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 pb-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t("profile")}
          </h1>
          <Button variant="ghost" size="icon" className="hover:bg-blue-100 dark:hover:bg-gray-700" asChild>
            <Link href="/settings">
              <Settings className="h-6 w-6 text-blue-600" />
            </Link>
          </Button>
        </div>

        {/* Profile Info */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-700">
          <CardContent className="p-8">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <Avatar className="w-28 h-28 border-4 border-white shadow-lg">
                  <AvatarImage src="/placeholder.svg?height=112&width=112" alt="Profile Picture" />
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                    LK
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute -bottom-2 -right-2 rounded-full w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg"
                >
                  <Camera className="w-5 h-5" />
                </Button>
              </div>

              <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Laura Korhonen</h2>

              <div className="flex items-center mb-3">
                <div className="flex mr-2">{renderStars(Math.floor(userStats.rating))}</div>
                <span className="text-sm text-gray-600 dark:text-gray-300">({userStats.rating})</span>
              </div>

              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <MapPin className="w-4 h-4 mr-2" />
                <span>Helsinki, Finland</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="bg-green-500 p-2 rounded-full mr-3">
                  <Euro className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold text-green-700 dark:text-green-300">
                  €{userStats.totalEarnings}
                </span>
              </div>
              <p className="text-sm text-green-600 dark:text-green-400 font-medium">{t("totalEarned")}</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="bg-blue-500 p-2 rounded-full mr-3">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold text-blue-700 dark:text-blue-300">{userStats.itemsListed}</span>
              </div>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">{t("itemsListed")}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Card className="border-0 shadow-xl bg-white dark:bg-gray-800">
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-100 dark:bg-gray-700 m-2 rounded-lg">
                <TabsTrigger
                  value="items"
                  className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600 font-semibold"
                >
                  {t("myItems")}
                </TabsTrigger>
                <TabsTrigger
                  value="rentals"
                  className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600 font-semibold"
                >
                  {t("myRentals")}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="items" className="p-4 space-y-4">
                {userItems.map((item) => (
                  <Card
                    key={item.id}
                    className="border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow duration-300"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            width={80}
                            height={80}
                            className="rounded-xl object-cover shadow-md"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-bold text-lg truncate text-gray-800 dark:text-white">{item.title}</h3>
                            {getStatusBadge(item.status)}
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                              <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                              <span>Listed {item.listedDate}</span>
                            </div>
                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                              <Euro className="w-4 h-4 mr-2 text-green-500" />
                              <span>€{item.price} / day</span>
                            </div>
                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                              <Clock className="w-4 h-4 mr-2 text-purple-500" />
                              <span>{item.timesRented} rentals</span>
                            </div>
                            <div className="flex items-center">
                              <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                              <span className="text-green-600 dark:text-green-400 font-semibold">
                                €{item.totalEarnings} earned
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="rentals" className="p-4 space-y-4">
                {userRentals.map((rental) => (
                  <Card
                    key={rental.id}
                    className="border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow duration-300"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <Image
                          src={rental.image || "/placeholder.svg"}
                          alt={rental.title}
                          width={80}
                          height={80}
                          className="rounded-xl object-cover shadow-md"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-bold text-lg truncate text-gray-800 dark:text-white">{rental.title}</h3>
                            {getStatusBadge(rental.status)}
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="text-gray-600 dark:text-gray-300">
                              <span className="font-medium">From: {rental.owner}</span>
                            </div>
                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                              <Euro className="w-4 h-4 mr-1 text-green-500" />
                              <span>€{rental.totalPaid}</span>
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">
                              <span>
                                {rental.status === "active" ? "Until" : "Ended"}: {rental.endDate}
                              </span>
                            </div>
                            <div className="flex items-center">
                              {rental.rating ? (
                                <>
                                  <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                                  <span className="text-gray-600 dark:text-gray-300">{rental.rating}/5</span>
                                </>
                              ) : rental.status === "completed" ? (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-7 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 border-blue-200"
                                >
                                  Rate
                                </Button>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation currentPage="profile" />
    </div>
  )
}
