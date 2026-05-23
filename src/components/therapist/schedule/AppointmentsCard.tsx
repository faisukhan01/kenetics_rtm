import React, { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"
import { Edit3 } from "lucide-react"

// NEW imports for ShadCN dialog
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
import { Button } from "@/components/ui/button"

interface Appointment {
  id: string
  patientId: string
  patientName: string
  sessionType: string
  exerciseCategory: string
  assignedExercise: string
  time: string
  date: string
  recurring: boolean
}

interface AppointmentsCardProps {
  searchTerm: string
  sortValue: string
  filterValue: string
  timeRange: string
  setTimeRange: React.Dispatch<React.SetStateAction<string>>
}

export default function AppointmentsCard({
  searchTerm,
  sortValue,
  filterValue,
  timeRange,
  setTimeRange,
}: AppointmentsCardProps) {
  // 1) Define your 12 appointments data *inside* this card
  const appointmentsData: Appointment[] = [
    {
      id: "1",
      patientId: "00924",
      patientName: "Alexander",
      sessionType: "Physical",
      exerciseCategory: "Upper Body Exercise",
      assignedExercise: "Wrist Stretches",
      time: "10:00 AM",
      date: "3-11-24",
      recurring: true,
    },
    {
      id: "2",
      patientId: "00930",
      patientName: "Charles",
      sessionType: "Online",
      exerciseCategory: "Balance Exercise",
      assignedExercise: "Side Stepping",
      time: "10:00 AM",
      date: "3-11-24",
      recurring: false,
    },
    {
      id: "3",
      patientId: "00936",
      patientName: "Maria",
      sessionType: "Physical",
      exerciseCategory: "Flexibility and Mobility",
      assignedExercise: "Wrist stretches",
      time: "9:30 AM",
      date: "3-12-24",
      recurring: false,
    },
    {
      id: "4",
      patientId: "00974",
      patientName: "Robert",
      sessionType: "Online",
      exerciseCategory: "Balance Exercise",
      assignedExercise: "Clock Reach",
      time: "11:00 AM",
      date: "3-09-24",
      recurring: true,
    },
    {
      id: "5",
      patientId: "01001",
      patientName: "Lisa",
      sessionType: "Physical",
      exerciseCategory: "Lower Body Exercise",
      assignedExercise: "Squats",
      time: "10:00 AM",
      date: "3-15-24",
      recurring: false,
    },
    {
      id: "6",
      patientId: "01002",
      patientName: "James",
      sessionType: "Online",
      exerciseCategory: "Balance Exercise",
      assignedExercise: "Tandem Walk",
      time: "2:00 PM",
      date: "3-15-24",
      recurring: true,
    },
    {
      id: "7",
      patientId: "01003",
      patientName: "Nancy",
      sessionType: "Physical",
      exerciseCategory: "Upper Body Exercise",
      assignedExercise: "Shoulder Press",
      time: "1:00 PM",
      date: "3-14-24",
      recurring: false,
    },
    {
      id: "8",
      patientId: "01004",
      patientName: "Sam",
      sessionType: "Online",
      exerciseCategory: "Flexibility and Mobility",
      assignedExercise: "Calf Stretches",
      time: "11:30 AM",
      date: "3-14-24",
      recurring: true,
    },
    {
      id: "9",
      patientId: "01005",
      patientName: "Karen",
      sessionType: "Physical",
      exerciseCategory: "Balance Exercise",
      assignedExercise: "Single-Leg Stand",
      time: "9:00 AM",
      date: "3-16-24",
      recurring: true,
    },
    {
      id: "10",
      patientId: "01006",
      patientName: "Michael",
      sessionType: "Online",
      exerciseCategory: "Upper Body Exercise",
      assignedExercise: "Push-Ups",
      time: "8:00 AM",
      date: "3-17-24",
      recurring: false,
    },
    {
      id: "11",
      patientId: "01007",
      patientName: "Sophia",
      sessionType: "Physical",
      exerciseCategory: "Lower Body Exercise",
      assignedExercise: "Lunges",
      time: "3:00 PM",
      date: "3-18-24",
      recurring: true,
    },
    {
      id: "12",
      patientId: "01008",
      patientName: "David",
      sessionType: "Online",
      exerciseCategory: "Flexibility and Mobility",
      assignedExercise: "Hamstring Stretch",
      time: "10:30 AM",
      date: "3-18-24",
      recurring: false,
    },
  ]

  // Utility: parse "MM-DD-YY" => Date object
  const parseDate = (dateStr: string) => {
    const [month, day, year] = dateStr.split("-").map(Number)
    return new Date(year + 2000, month - 1, day)
  }

  // Example "today" for upcoming/past comparisons
  const now = new Date(2024, 2, 11) // March 11, 2024

  // 2) Filter by searchTerm (patientName)
  let filtered = appointmentsData.filter((appt) =>
    appt.patientName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // 3) Filter by "all", "upcoming", "past"
  filtered = filtered.filter((appt) => {
    const apptDate = parseDate(appt.date)
    if (filterValue === "all") return true
    if (filterValue === "upcoming") return apptDate >= now
    if (filterValue === "past") return apptDate < now
    return true
  })

  // 4) Filter by day/week/month
  filtered = filtered.filter((appt) => {
    const apptDate = parseDate(appt.date)
    if (timeRange === "day") {
      return apptDate.toDateString() === now.toDateString()
    } else if (timeRange === "week") {
      const diff = apptDate.getTime() - now.getTime()
      return diff >= 0 && diff <= 7 * 24 * 60 * 60 * 1000
    } else if (timeRange === "month") {
      return (
        apptDate.getMonth() === now.getMonth() &&
        apptDate.getFullYear() === now.getFullYear()
      )
    }
    return true
  })

  // 5) Sort by name, date, or time
  filtered = filtered.sort((a, b) => {
    if (sortValue === "name") {
      return a.patientName.localeCompare(b.patientName)
    } else if (sortValue === "date") {
      return parseDate(a.date).getTime() - parseDate(b.date).getTime()
    } else if (sortValue === "time") {
      const parseTime = (timeStr: string) => {
        const [hourMin, ampm] = timeStr.split(" ")
        const [hr, min] = hourMin.split(":").map(Number)
        let totalMinutes = (hr % 12) * 60 + min
        if (ampm.toLowerCase() === "pm") totalMinutes += 12 * 60
        return totalMinutes
      }
      return parseTime(a.time) - parseTime(b.time)
    }
    return 0
  })

  return (
    <Card className="shadow-lg p-4">
      {/* 1) Card Header with Day/Week/Month toggle */}
      <CardHeader className="pb-3">
        <CardTitle>
          {/* Center the toggle */}
          <div className="flex justify-center">
            <ToggleGroup
              type="single"
              value={timeRange}
              onValueChange={(val) => val && setTimeRange(val)}
              className="bg-white rounded-full border border-gray-200 text-sm"
            >
              <ToggleGroupItem
                value="day"
                className="
                  px-4 py-1
                  data-[state=on]:bg-[#E7FF6E]
                  data-[state=on]:text-black
                  rounded-full
                "
              >
                DAY
              </ToggleGroupItem>
              <ToggleGroupItem
                value="week"
                className="
                  px-4 py-1
                  data-[state=on]:bg-[#E7FF6E]
                  data-[state=on]:text-black
                  rounded-full
                "
              >
                WEEK
              </ToggleGroupItem>
              <ToggleGroupItem
                value="month"
                className="
                  px-4 py-1
                  data-[state=on]:bg-[#E7FF6E]
                  data-[state=on]:text-black
                  rounded-full
                "
              >
                MONTH
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardTitle>
      </CardHeader>

      {/* 2) Card Content: Appointments Table */}
      <CardContent>
        <div className="overflow-x-auto">
          <Table className="min-w-[900px] text-sm">
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Session Type</TableHead>
                <TableHead>Exercise Category</TableHead>
                <TableHead>Assigned Exercise</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Recurring</TableHead>
                <TableHead>Edit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((appt) => (
                <TableRow key={appt.id}>
                  <TableCell>{appt.patientId}</TableCell>
                  <TableCell>{appt.patientName}</TableCell>
                  <TableCell>{appt.sessionType}</TableCell>
                  <TableCell>{appt.exerciseCategory}</TableCell>
                  <TableCell>{appt.assignedExercise}</TableCell>
                  <TableCell>{appt.time}</TableCell>
                  <TableCell>{appt.date}</TableCell>
                  <TableCell>{appt.recurring ? "Yes" : "No"}</TableCell>
                  <TableCell>
                    {/* Add a ShadCN dialog triggered by the "Edit" icon */}
                    <EditDialog appt={appt} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

/** This is a separate component for the "Edit" dialog, 
    so the code remains clean and reusable. */
function EditDialog({ appt }: { appt: Appointment }) {
  // Temporary local state to hold form data
  // Just placeholders for demonstration
  const [editedName, setEditedName] = useState(appt.patientName)
  const [editedExercise, setEditedExercise] = useState(appt.assignedExercise)
  const [editedTime, setEditedTime] = useState(appt.time)
  const [editedDate, setEditedDate] = useState(appt.date)
  const [editedRecurring, setEditedRecurring] = useState(appt.recurring)

  // A placeholder function to handle "Save" action
  const handleSave = () => {
    console.log("Saving updated data:", {
      editedName,
      editedExercise,
      editedTime,
      editedDate,
      editedRecurring,
    })
    // In a real app, you'd do an API call or dispatch Redux action here.
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-black hover:text-[#E7FF6E]">
          <Edit3 className="w-4 h-4" />
        </button>
      </DialogTrigger>

      <DialogPortal>
        <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />
        <DialogContent
          className="
            fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
            z-50 w-full max-w-[95vw] sm:max-w-md bg-white p-4
            rounded-xl shadow-lg
          "
        >
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">Edit Appointment</DialogTitle>
          </DialogHeader>

          {/* Body: A simple form to edit the appointment */}
          <div className="mt-2 space-y-4 text-sm text-gray-700">
            {/* Patient Name */}
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Patient Name
              </label>
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="
                  w-full border border-gray-300 rounded px-3 py-1
                  focus:outline-none focus:ring-2 focus:ring-[#E7FF6E]
                "
              />
            </div>

            {/* Assigned Exercise */}
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Assigned Exercise
              </label>
              <input
                type="text"
                value={editedExercise}
                onChange={(e) => setEditedExercise(e.target.value)}
                className="
                  w-full border border-gray-300 rounded px-3 py-1
                  focus:outline-none focus:ring-2 focus:ring-[#E7FF6E]
                "
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Time
              </label>
              <input
                type="text"
                value={editedTime}
                onChange={(e) => setEditedTime(e.target.value)}
                className="
                  w-full border border-gray-300 rounded px-3 py-1
                  focus:outline-none focus:ring-2 focus:ring-[#E7FF6E]
                "
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Date
              </label>
              <input
                type="text"
                value={editedDate}
                onChange={(e) => setEditedDate(e.target.value)}
                className="
                  w-full border border-gray-300 rounded px-3 py-1
                  focus:outline-none focus:ring-2 focus:ring-[#E7FF6E]
                "
              />
            </div>

            {/* Recurring */}
            <div className="flex items-center gap-2">
              <label className="text-gray-600 font-medium">Recurring?</label>
              <input
                type="checkbox"
                checked={editedRecurring}
                onChange={(e) => setEditedRecurring(e.target.checked)}
                className="
                  h-4 w-4 accent-[#E7FF6E]
                "
              />
            </div>
          </div>

          {/* Footer: Cancel + Save */}
          <div className="mt-4 flex justify-end gap-2">
            <DialogClose
              className="
                bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-black
                px-4 py-2 rounded-full text-sm
              "
            >
              Cancel
            </DialogClose>
            {/* Wrap Save in DialogClose asChild if you want to close upon saving */}
            <DialogClose asChild>
              <Button
                onClick={handleSave}
                className="
                  bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E]
                  px-4 py-2 rounded-full text-sm font-semibold transition-colors
                "
              >
                Save
              </Button>
            </DialogClose>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
