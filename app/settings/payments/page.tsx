"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CreditCard, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useLanguage } from "@/contexts/language-context"

const paymentMethods = [
  {
    id: 1,
    type: "card",
    last4: "4242",
    brand: "Visa",
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
  },
  {
    id: 2,
    type: "card",
    last4: "5555",
    brand: "Mastercard",
    expiryMonth: 8,
    expiryYear: 2026,
    isDefault: false,
  },
]

export default function PaymentMethodsPage() {
  const [methods, setMethods] = useState(paymentMethods)
  const { toast } = useToast()
  const { t } = useLanguage()

  const handleDelete = (id: number) => {
    setMethods((prev) => prev.filter((method) => method.id !== id))
    toast({
      title: "Payment Method Removed",
      description: "The payment method has been successfully removed.",
    })
  }

  const handleSetDefault = (id: number) => {
    setMethods((prev) =>
      prev.map((method) => ({
        ...method,
        isDefault: method.id === id,
      })),
    )
    toast({
      title: "Default Payment Updated",
      description: "Your default payment method has been updated.",
    })
  }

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
            {t("paymentMethods")}
          </h1>
        </div>

        {/* Add New Payment Method */}
        <Card className="mb-6 border-0 shadow-xl bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700">
          <CardContent className="p-6">
            <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Add New Payment Method
            </Button>
          </CardContent>
        </Card>

        {/* Existing Payment Methods */}
        <div className="space-y-4">
          {methods.map((method) => (
            <Card key={method.id} className="border-0 shadow-xl bg-white dark:bg-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-3 rounded-xl">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-800 dark:text-white">
                          {method.brand} •••• {method.last4}
                        </span>
                        {method.isDefault && (
                          <Badge className="bg-green-100 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300">
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Expires {method.expiryMonth.toString().padStart(2, "0")}/{method.expiryYear}
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    {!method.isDefault && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetDefault(method.id)}
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                      >
                        Set Default
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(method.id)}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Security Notice */}
        <Card className="mt-6 border-0 shadow-xl bg-blue-50 dark:bg-gray-800">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Security & Privacy</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Your payment information is encrypted and securely stored. We never store your full card details on our
              servers.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
