"use client"

import { Home, PlusCircle, MessageCircle, User } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface BottomNavigationProps {
  currentPage: "home" | "add" | "messages" | "profile"
}

export function BottomNavigation({ currentPage }: BottomNavigationProps) {
  const navItems = [
    { id: "home", icon: Home, label: "Home", href: "/home" },
    { id: "add", icon: PlusCircle, label: "Add Item", href: "/add-item" },
    { id: "messages", icon: MessageCircle, label: "Messages", href: "/messages" },
    { id: "profile", icon: User, label: "Profile", href: "/profile" },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border">
      <div className="flex justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex flex-col items-center py-2 px-3 text-xs transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
