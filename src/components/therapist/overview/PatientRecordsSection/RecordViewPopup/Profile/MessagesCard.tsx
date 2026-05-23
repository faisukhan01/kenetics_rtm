import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const messagesData = [
  {
    id: 1,
    name: "Ibrahim Yemeni",
    avatar: "https://via.placeholder.com/50",
    time: "02:17",
    snippet: "Hey, Are you there",
  },
  {
    id: 2,
    name: "Ibrahim Yemeni",
    avatar: "https://via.placeholder.com/50",
    time: "11:30",
    snippet: "Can you preview my exercise",
  },
  {
    id: 3,
    name: "Ibrahim Yemeni",
    avatar: "https://via.placeholder.com/50",
    time: "14:35",
    snippet: "Looking forward to our meeting tomorrow.",
  },
]

export default function MessagesCard() {
  return (
    <div className="w-full md:w-auto md:max-w-sm">
      <Card className="rounded-xl shadow-lg">
        {/* Header */}
        <CardHeader className="px-4 py-3">
          <CardTitle className="text-sm font-bold">Messages</CardTitle>
        </CardHeader>

        {/* Content */}
        <CardContent className="px-4 pb-4 space-y-4">
          {/* Messages list */}
          <div className="space-y-3">
            {messagesData.map((msg) => (
              <div key={msg.id} className="flex items-start gap-2">
                {/* Smaller avatar */}
                <Avatar className="w-8 h-8">
                  <AvatarImage src={msg.avatar} alt={msg.name} />
                  <AvatarFallback>
                    {msg.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                {/* Name + snippet */}
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-semibold text-gray-800">
                      {msg.name}
                    </h4>
                    <p className="text-[10px] text-gray-500">{msg.time}</p>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {msg.snippet}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* View All button */}
          <div className="pt-2 flex justify-center">
            <Button
              className="
                bg-[#E7FF6E]
                text-black
                hover:bg-black
                hover:text-[#E7FF6E]
                font-semibold
                rounded-full
                px-4
                py-1
                text-xs
              "
            >
              View All
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
