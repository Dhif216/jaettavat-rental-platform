"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BottomNavigation } from "@/components/bottom-navigation"
import Link from "next/link"

const conversations = [
  {
    id: "mikko",
    name: "Mikko J.",
    avatar: "/placeholder.svg?height=50&width=50",
    lastMessage: "Yes, the drill is available for that weekend. You can...",
    time: "2h ago",
    unread: 2,
    isUnread: true,
  },
  {
    id: "anna",
    name: "Anna L.",
    avatar: "/placeholder.svg?height=50&width=50",
    lastMessage: "Thank you for returning the camera in perfect condition!",
    time: "Yesterday",
    unread: 0,
    isUnread: false,
  },
  {
    id: "juha",
    name: "Juha S.",
    avatar: "/placeholder.svg?height=50&width=50",
    lastMessage: "I'm interested in your electric bike. Is it still available?",
    time: "3 days ago",
    unread: 0,
    isUnread: false,
  },
]

export default function MessagesPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Messages</h1>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {conversations.map((conversation) => (
              <Link key={conversation.id} href={`/messages/${conversation.id}`}>
                <div
                  className={`flex items-center p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors ${
                    conversation.isUnread ? "bg-primary/5" : ""
                  }`}
                >
                  <Avatar className="w-12 h-12 mr-4">
                    <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                    <AvatarFallback>
                      {conversation.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center">
                        <span className="font-semibold">{conversation.name}</span>
                        {conversation.unread > 0 && (
                          <Badge
                            variant="default"
                            className="ml-2 rounded-full w-5 h-5 p-0 flex items-center justify-center text-xs"
                          >
                            {conversation.unread}
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">{conversation.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate max-w-64">{conversation.lastMessage}</p>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <BottomNavigation currentPage="messages" />
    </div>
  )
}
