import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"

const exercises = [
  { name: "Wall push-ups", completion: "50% Completed" },
  { name: "Front arm raises", completion: "85% Completed" },
  { name: "Shoulder rolls", completion: "Completed" },
  { name: "Wall-supported lunges", completion: "20% Completed" },
]

export default function AssignedExercise() {
  // State for the exercise filter (default "weekly")
  const [filter, setFilter] = useState("weekly")

  return (
    <Card className="rounded-xl shadow-lg w-full">
      {/* Header with Title on the left and Filter Select on the right */}
      <CardHeader className="p-4">
        <div className="flex items-center justify-between w-full whitespace-nowrap">
          <CardTitle className="text-md font-bold text-gray-800 whitespace-nowrap">
            Assigned Exercise
          </CardTitle>
          <div className="min-w-[110px] flex-shrink-0">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger
                className="
                  bg-[#E7FF6E] text-black rounded-full
                  hover:bg-black hover:text-[#E7FF6E]
                  transition-colors text-sm whitespace-nowrap
                "
              >
                <SelectValue placeholder="Weekly" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="day">Day</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-4">
        {/* Assigned Exercises List */}
        <div className="space-y-2">
          {exercises.map((ex, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gray-400" />
                <span className="text-sm font-medium text-gray-700">{ex.name}</span>
              </div>
              <span className="text-sm text-gray-600">{ex.completion}</span>
            </div>
          ))}
        </div>

        {/* Edit Exercise button, aligned to left */}
        <div>
          <Button
            className="
              bg-[#E7FF6E] text-black
              hover:bg-black hover:text-[#E7FF6E]
              font-semibold rounded-full
              px-6 py-2 transition-colors text-sm
            "
          >
            Edit Exercise
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
