"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Bell, Mail } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useLanguage } from "@/contexts/language-context"

export default function NotificationsPage() {
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: true,
    messageNotifications: true,
    bookingUpdates: true,
    paymentNotifications: true,
    marketingEmails: false,
    weeklyDigest: true,
  })
  const { toast } = useToast()
  const { t } = useLanguage()

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
    toast({
      title: "Settings Updated",
      description: "Your notification preferences have been saved.",
    })
  }

  const notificationSections = [
    {
      title: "Push Notifications",
      icon: Bell,
      items: [
        {
          key: "pushNotifications" as const,
          label: "Enable Push Notifications",
          description: "Receive notifications on your device",
        },
        {
          key: "messageNotifications" as const,
          label: "New Messages",
          description: "When someone sends you a message",
        },
        {
          key: "bookingUpdates" as const,
          label: "Booking Updates",
          description: "Updates about your rentals and bookings",
        },
      ],
    },
    {
      title: "Email Notifications",
      icon: Mail,
      items: [
        {
          key: "emailNotifications" as const,
          label: "Enable Email Notifications",
          description: "Receive important updates via email",
        },
        {
          key: "paymentNotifications" as const,
          label: "Payment Confirmations",
          description: "Receipts and payment confirmations",
        },
        {
          key: "weeklyDigest" as const,
          label: "Weekly Digest",
          description: "Summary of your activity and new items nearby",
        },
        {
          key: "marketingEmails" as const,
          label: "Marketing Emails",
          description: "Tips, promotions, and platform updates",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" asChild className="mr-3 hover:bg-blue-100 dark:hover:bg-gray-700">
            <Link href="/settings">
              <ArrowLeft className="h-5 w-5 text-blue-600" />
            </Link>
          </Button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t("notifications")}
          </h1>
        </div>

        <div className="space-y-6">
          {notificationSections.map((section) => {
            const Icon = section.icon
            return (
              <Card key={section.title} className="border-0 shadow-xl bg-white dark:bg-gray-800">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-t-lg">
                  <CardTitle className="flex items-center text-gray-800 dark:text-white">
                    <Icon className="w-5 h-5 mr-3 text-blue-600" />
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {section.items.map((item, index) => (
                    <div
                      key={item.key}
                      className={`p-4 ${index < section.items.length - 1 ? "border-b border-gray-100 dark:border-gray-600" : ""}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-800 dark:text-white">{item.label}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{item.description}</p>
                        </div>
                        <Switch checked={settings[item.key]} onCheckedChange={() => handleToggle(item.key)} />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <Card className="mt-6 border-0 shadow-xl bg-gradient-to-r from-orange-50 to-red-50 dark:from-gray-800 dark:to-gray-700">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start text-orange-600 border-orange-200 hover:bg-orange-50"
              >
                Disable All Notifications
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-green-600 border-green-200 hover:bg-green-50"
              >
                Reset to Default Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
