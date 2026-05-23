import { useState } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// Sample data for each filter
const dayData = [
  { tasksCompleted: "20 assign Tasks", startTime: "10:00 AM", endTime: "11:00 AM", completion: "95% Completed", attempts: 1, date: "08/07/2021" },
  { tasksCompleted: "15 assign Tasks", startTime: "2:00 PM",  endTime: "3:00 PM",  completion: "90% Completed", attempts: 2, date: "08/07/2021" },
  { tasksCompleted: "12 assign Tasks", startTime: "4:00 PM",  endTime: "5:00 PM",  completion: "85% Completed", attempts: 1, date: "08/07/2021" },
]

const weekData = [
  { tasksCompleted: "20 assign Tasks", startTime: "10:00 AM", endTime: "11:00 AM", completion: "95% Completed", attempts: 1, date: "08/07/2021" },
  { tasksCompleted: "25 assign Tasks", startTime: "1:00 PM",  endTime: "2:00 PM",  completion: "85% Completed", attempts: 3, date: "08/05/2021" },
  { tasksCompleted: "18 assign Tasks", startTime: "4:00 PM",  endTime: "5:00 PM",  completion: "92% Completed", attempts: 1, date: "08/03/2021" },
  { tasksCompleted: "22 assign Tasks", startTime: "9:00 AM",  endTime: "10:30 AM", completion: "90% Completed", attempts: 1, date: "08/02/2021" },
  { tasksCompleted: "16 assign Tasks", startTime: "11:00 AM", endTime: "12:00 PM", completion: "89% Completed", attempts: 2, date: "08/01/2021" },
  { tasksCompleted: "30 assign Tasks", startTime: "2:00 PM",  endTime: "3:30 PM",  completion: "93% Completed", attempts: 2, date: "07/31/2021" },
]

const monthData = [
  { tasksCompleted: "22 assign Tasks", startTime: "9:00 AM",  endTime: "9:45 AM",  completion: "88% Completed", attempts: 2, date: "08/02/2021" },
  { tasksCompleted: "30 assign Tasks", startTime: "3:00 PM",  endTime: "4:00 PM",  completion: "93% Completed", attempts: 1, date: "07/30/2021" },
  { tasksCompleted: "25 assign Tasks", startTime: "1:00 PM",  endTime: "1:50 PM",  completion: "90% Completed", attempts: 2, date: "07/29/2021" },
]

export default function AdherenceTable() {
  const [filter, setFilter] = useState<"day" | "week" | "month">("week")

  // Choose data based on active filter
  let tableData = weekData
  if (filter === "day") tableData = dayData
  else if (filter === "month") tableData = monthData

  return (
    <Card className="rounded-xl shadow-lg">
      <CardHeader className="p-4">
        {/* Centered filter buttons */}
        <div className="flex justify-center w-full">
          <ToggleGroup
            type="single"
            value={filter}
            onValueChange={(val) => {
              if (val) setFilter(val as "day" | "week" | "month")
            }}
            className="inline-flex bg-white rounded-full border border-gray-200 text-sm"
          >
            <ToggleGroupItem
              value="day"
              className="px-3 py-1 rounded-full data-[state=on]:bg-[#E7FF6E] data-[state=on]:text-black"
            >
              DAY
            </ToggleGroupItem>
            <ToggleGroupItem
              value="week"
              className="px-3 py-1 rounded-full data-[state=on]:bg-[#E7FF6E] data-[state=on]:text-black"
            >
              WEEK
            </ToggleGroupItem>
            <ToggleGroupItem
              value="month"
              className="px-3 py-1 rounded-full data-[state=on]:bg-[#E7FF6E] data-[state=on]:text-black"
            >
              MONTH
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        {/* Table container for horizontal scrolling on very small screens */}
        <div className="w-full overflow-x-auto">
          <Table className="table-fixed w-full text-xs md:text-sm">
            <TableHeader>
              <TableRow>
                <TableHead className="break-words whitespace-normal">Task Completed</TableHead>
                <TableHead className="break-words whitespace-normal">Start time</TableHead>
                <TableHead className="break-words whitespace-normal">End time</TableHead>
                <TableHead className="break-words whitespace-normal">Complete</TableHead>
                <TableHead className="break-words whitespace-normal">Attempts</TableHead>
                <TableHead className="break-words whitespace-normal">View Recording</TableHead>
                <TableHead className="break-words whitespace-normal">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="break-words whitespace-normal">{item.tasksCompleted}</TableCell>
                  <TableCell className="break-words whitespace-normal">{item.startTime}</TableCell>
                  <TableCell className="break-words whitespace-normal">{item.endTime}</TableCell>
                  <TableCell className="break-words whitespace-normal">{item.completion}</TableCell>
                  <TableCell className="break-words whitespace-normal">{item.attempts}</TableCell>
                  <TableCell className="break-words whitespace-normal">
                    <Button
                      className="
                        bg-[#E7FF6E] text-black
                        hover:bg-black hover:text-[#E7FF6E]
                        font-semibold px-4 py-1 rounded-full transition-colors text-xs
                      "
                    >
                      View
                    </Button>
                  </TableCell>
                  <TableCell className="break-words whitespace-normal">{item.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
