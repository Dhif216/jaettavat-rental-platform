"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Shield, FileCodeIcon as FileContract, Handshake, Euro } from "lucide-react"
import Image from "next/image"
import { LoadingScreen } from "@/components/loading-screen"
import { useLanguage } from "@/contexts/language-context"

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(true)
  const { t } = useLanguage()

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t("appName")}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">{t("tagline")}</p>
        </div>

        {/* Hero Image */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8">
            <Image
                          src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              alt="People sharing items"
              width={600}
              height={600}
                          className="w-[600px] h-[600px] object-cover object-center mx-auto"


            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">{t("howItWorks")}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Search className="text-white text-2xl" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">1. {t("search")}</h3>
              <p className="text-gray-600 dark:text-gray-300">{t("searchDesc")}</p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Handshake className="text-white text-2xl" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">2. {t("rent")}</h3>
              <p className="text-gray-600 dark:text-gray-300">{t("rentDesc")}</p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-500 to-green-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Euro className="text-white text-2xl" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">3. {t("earn")}</h3>
              <p className="text-gray-600 dark:text-gray-300">{t("earnDesc")}</p>
            </div>
          </div>
        </div>

        {/* Safety Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">{t("safeSecure")}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-700 hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Shield className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">{t("trustedCommunity")}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t("trustedDesc")}</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-gray-700 hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <FileContract className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">{t("damageProtection")}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t("damageDesc")}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            asChild
          >
            <a href="/auth">{t("login")}</a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300"
            asChild
          >
            <a href="/auth?tab=register">{t("getStarted")}</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
