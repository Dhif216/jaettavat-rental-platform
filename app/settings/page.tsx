"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  ChevronRight,
  User,
  CreditCard,
  Bell,
  Globe,
  Palette,
  HelpCircle,
  Phone,
  FileText,
} from "lucide-react"
import { useTheme } from "next-themes"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useToast } from "@/hooks/use-toast"
import { useLanguage } from "@/contexts/language-context"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const router = useRouter()
  const { toast } = useToast()
  const { language, setLanguage, t } = useLanguage()

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    })
    setTimeout(() => {
      router.push("/")
    }, 1500)
  }

  const settingsItems = [
    {
      icon: User,
      title: t("editProfile"),
      href: "/settings/profile",
      color: "text-blue-600",
    },
    {
      icon: CreditCard,
      title: t("paymentMethods"),
      href: "/settings/payments",
      color: "text-green-600",
    },
    {
      icon: Bell,
      title: t("notifications"),
      href: "/settings/notifications",
      color: "text-orange-600",
    },
  ]

  const supportItems = [
    {
      icon: HelpCircle,
      title: t("helpCenter"),
      href: "/settings/help",
      color: "text-purple-600",
    },
    {
      icon: Phone,
      title: t("contactUs"),
      href: "/settings/contact",
      color: "text-blue-600",
    },
    {
      icon: FileText,
      title: t("termsPrivacy"),
      href: "/settings/terms",
      color: "text-gray-600",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" asChild className="mr-3 hover:bg-blue-100 dark:hover:bg-gray-700">
            <Link href="/profile">
              <ArrowLeft className="h-5 w-5 text-blue-600" />
            </Link>
          </Button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t("settings")}
          </h1>
        </div>

        {/* Account Settings */}
        <Card className="mb-6 border-0 shadow-xl bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-t-lg">
            <CardTitle className="text-gray-800 dark:text-white">{t("account")}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {settingsItems.map((item, index) => {
              const Icon = item.icon
              return (
                <Link key={index} href={item.href}>
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-600 last:border-b-0">
                    <div className="flex items-center">
                      <Icon className={`w-5 h-5 mr-3 ${item.color}`} />
                      <span className="text-gray-800 dark:text-white font-medium">{item.title}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                </Link>
              )
            })}
          </CardContent>
        </Card>

        {/* App Settings */}
        <Card className="mb-6 border-0 shadow-xl bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-t-lg">
            <CardTitle className="text-gray-800 dark:text-white">{t("appSettings")}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-600">
              <div className="flex items-center">
                <Globe className="w-5 h-5 mr-3 text-blue-600" />
                <span className="text-gray-800 dark:text-white font-medium">{t("language")}</span>
              </div>
              <Select value={language} onValueChange={(value: "en" | "fi") => setLanguage(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="fi">Suomi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center">
                <Palette className="w-5 h-5 mr-3 text-purple-600" />
                <span className="text-gray-800 dark:text-white font-medium">{t("darkMode")}</span>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} />
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Card className="mb-6 border-0 shadow-xl bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-t-lg">
            <CardTitle className="text-gray-800 dark:text-white">{t("support")}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {supportItems.map((item, index) => {
              const Icon = item.icon
              return (
                <Link key={index} href={item.href}>
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-600 last:border-b-0">
                    <div className="flex items-center">
                      <Icon className={`w-5 h-5 mr-3 ${item.color}`} />
                      <span className="text-gray-800 dark:text-white font-medium">{item.title}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                </Link>
              )
            })}
          </CardContent>
        </Card>

        <Button
          variant="outline"
          className="w-full border-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
          onClick={handleLogout}
        >
          {t("logOut")}
        </Button>
      </div>

      <BottomNavigation currentPage="profile" />
    </div>
  )
}
