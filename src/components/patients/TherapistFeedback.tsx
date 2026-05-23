import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

// ShadCN dialog imports
import {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"

// Example feedback data
const feedbacks = [
  {
    id: 1,
    text: "This exercise improves flexibility.",
    posted: "3 days ago",
    avatar: "/avatar1.jpg",
  },
  {
    id: 2,
    text: "Your strength is improving gradually.",
    posted: "5 days ago",
    avatar: "/avatar2.jpg",
  },
  {
    id: 3,
    text: "Maintain posture for better results.",
    posted: "1 week ago",
    avatar: "/avatar3.jpg",
  },
]

export default function TherapistFeedback() {
  // For controlling the "Read More" popup
  const [open, setOpen] = useState(false)

  return (
    <Card className="w-full shadow-lg rounded-xl p-6">
      {/* Header Section */}
      <CardHeader>
        <div className="grid grid-cols-2 gap-2">
          <CardTitle className="text-base sm:text-lg font-semibold">
            Therapist Feedback
          </CardTitle>
          <CardTitle className="text-base sm:text-lg font-semibold text-right">
            Video Analysis
          </CardTitle>
        </div>
      </CardHeader>

      {/* Feedback and Video Analysis Row */}
      <CardContent className="space-y-4">
        {feedbacks.map((feedback) => (
          <div
            key={feedback.id}
            className="grid grid-cols-2 gap-4 items-center"
          >
            {/* Left Side: Feedback */}
            <div className="flex items-center space-x-3">
              <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
                {feedback.avatar ? (
                  <AvatarImage src={feedback.avatar} alt="User Avatar" />
                ) : (
                  <AvatarFallback className="bg-gray-200">D</AvatarFallback>
                )}
              </Avatar>
              <div>
                <p className="text-xs sm:text-sm md:text-base text-gray-800 font-medium">
                  {feedback.text}
                </p>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-500">
                  Posted: {feedback.posted}
                </p>
              </div>
            </div>

            {/* Right Side: Video Box */}
            <div className="flex justify-end">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 flex items-center justify-center rounded-lg">
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-500">
                  Video
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Read More Button (opens Dialog) */}
        <div className="mt-4 flex justify-center">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#E7FF6E] text-black font-semibold hover:bg-[#d6e658]">
                Read More
              </Button>
            </DialogTrigger>

            <DialogPortal>
              <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />
              <DialogContent
                className="
                  fixed left-1/2 top-1/2
                  -translate-x-1/2 -translate-y-1/2
                  z-50 w-full max-w-[95vw] sm:max-w-lg
                  bg-white p-4
                  rounded-xl shadow-lg
                "
              >
                <DialogHeader>
                  <DialogTitle className="text-lg font-bold">
                    Therapist Feedback
                  </DialogTitle>
                </DialogHeader>

                {/* Display all feedback items in a 2-col layout (feedback + video) */}
                <div className="mt-2 space-y-4">
                  {feedbacks.map((feedback) => (
                    <div
                      key={feedback.id}
                      className="grid grid-cols-2 gap-4 items-center"
                    >
                      {/* Left: avatar + text */}
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
                          {feedback.avatar ? (
                            <AvatarImage src={feedback.avatar} alt="User Avatar" />
                          ) : (
                            <AvatarFallback className="bg-gray-200">D</AvatarFallback>
                          )}
                        </Avatar>
                        <div>
                          <p className="text-sm text-gray-800 font-medium">
                            {feedback.text}
                          </p>
                          <p className="text-xs text-gray-500">
                            Posted: {feedback.posted}
                          </p>
                        </div>
                      </div>
                      {/* Right: Video Box */}
                      <div className="flex justify-end">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 flex items-center justify-center rounded-lg">
                          <p className="text-[10px] sm:text-xs text-gray-500">
                            Video
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Single close button */}
                <div className="mt-4 flex justify-end">
                  <DialogClose
                    className="
                      bg-gray-200 text-gray-700
                      hover:bg-gray-300 hover:text-black
                      px-4 py-2
                      rounded-full
                      text-sm
                    "
                  >
                    Close
                  </DialogClose>
                </div>
              </DialogContent>
            </DialogPortal>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  )
}
