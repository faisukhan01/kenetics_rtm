import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Example feedback data
const feedbackItems = [
  { date: "23/5/2023", text: "Great progress on Stretching exercises!" },
  { date: "28/5/2023", text: "Great progress on Stretching exercises!" },
  { date: "5/6/2023", text: "Great progress on Stretching exercises!" },
  { date: "10/6/2023", text: "Great progress on Stretching exercises!" },
  { date: "10/6/2023", text: "Great progress on Stretching exercises!" },
]

export default function FeedbackHistory() {
  return (
    <Card className="rounded-xl shadow-lg w-full">
      {/* Header */}
      <CardHeader className="p-4">
        <CardTitle className="text-md font-bold">Feedback History</CardTitle>
      </CardHeader>

      {/* Body: list of feedback + button */}
      <CardContent className="p-4 space-y-4">
        {/* Feedback list */}
        <div className="space-y-2">
          {feedbackItems.map((item, idx) => (
            <div
              key={idx}
              className="
                text-sm
                text-gray-700
                px-3
                py-2
                bg-white
                border
                border-gray-200
                rounded-md
              "
            >
              {item.date} - {item.text}
            </div>
          ))}
        </div>

        {/* Add Recommendations button */}
        <Button
          className="
            bg-[#E7FF6E]
            text-black
            hover:bg-black
            hover:text-[#E7FF6E]
            font-semibold
            rounded-full
            px-6
            py-2
            transition-colors
            text-sm
          "
        >
          Add Recommendations
        </Button>
      </CardContent>
    </Card>
  )
}
