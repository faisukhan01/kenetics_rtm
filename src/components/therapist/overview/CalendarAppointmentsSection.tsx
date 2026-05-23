import { useState, useMemo } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { format } from "date-fns"

// NEW imports for the popup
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
import { X } from "lucide-react"

// We'll define "now" for the real current date/time.
const now = new Date()

// Sample appointments: some on March 19, 2025 (old) + some on today's date (new).
const sampleAppointments = [
  // --- Old ones for 2025-03-19:
  {
    id: 1,
    name: "Rachel Greene",
    avatar: "/avatars/avatar1.png",
    type: "Video Consultancy",
    date: new Date(2025, 2, 19),
    completed: true,
  },
  {
    id: 2,
    name: "John Doe",
    avatar: "/avatars/avatar2.png",
    type: "Clinic Appointment",
    date: new Date(2025, 2, 19),
    completed: true,
  },
  {
    id: 3,
    name: "Ben Affleck",
    avatar: "/avatars/avatar3.png",
    type: "Back Surgery",
    date: new Date(2025, 2, 19),
    completed: false,
  },
  {
    id: 4,
    name: "Karina",
    avatar: "/avatars/avatar4.png",
    type: "Hospital appointment",
    date: new Date(2025, 2, 19),
    completed: false,
  },

  // --- New ones for "today" (the real current date):
  {
    id: 5,
    name: "Alice Morgan",
    avatar: "/avatars/avatar5.png",
    type: "Physical Therapy",
    date: now,
    completed: false,
  },
  {
    id: 6,
    name: "Bob Jackson",
    avatar: "/avatars/avatar6.png",
    type: "Follow-Up Check",
    date: now,
    completed: true,
  },
]

// Helper to check if two dates are the same day
function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export default function CalendarAppointmentsSection() {
  // Start with today's date selected
  const [selectedDate, setSelectedDate] = useState(now)
  const [selectedYear, setSelectedYear] = useState(now.getFullYear())

  // Build a small list of years starting from current year
  const currentYear = now.getFullYear()
  const years = [currentYear, currentYear + 1, currentYear + 2, currentYear + 3]

  // Handle user picking a different year
  const handleYearChange = (val: string) => {
    const newYear = Number(val)
    setSelectedYear(newYear)
    setSelectedDate((prev) => new Date(newYear, prev.getMonth(), prev.getDate()))
  }

  // Filter sample appointments to only those on selectedDate
  const filteredAppointments = useMemo(() => {
    return sampleAppointments.filter((appt) => isSameDay(appt.date, selectedDate))
  }, [selectedDate])

  // If selectedDate is "today," show "Today's Appointments"
  const isToday = isSameDay(selectedDate, now)
  const appointmentsHeading = isToday
    ? "Today's Appointments"
    : `${format(selectedDate, "MMM d, yyyy")}'s Appointments`

  return (
    <Card className="rounded-2xl shadow-lg w-full">
      <CardHeader>
        <div className="flex items-center justify-between w-full">
          <CardTitle className="text-lg font-bold">Calendar</CardTitle>
          <Select value={String(selectedYear)} onValueChange={handleYearChange}>
            <SelectTrigger className="w-[90px] bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E]">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col items-center">
        {/* Calendar with black highlight for selected day */}
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          initialFocus
          className="
            mb-4
            [&_.rdp-table]:mx-auto
            [&_.rdp-caption_label]:text-center

            /* Override the default highlight to black + white text */
            [&_.rdp-day[data-selected]]:bg-black!important
            [&_.rdp-day[data-selected]]:text-white!important
            [&_.rdp-day[data-selected]]:hover:bg-black!important
          "
        />

        <div className="w-full flex items-center justify-between mb-2">
          <h3 className="font-semibold">{appointmentsHeading}</h3>

          {/* NEW: Wrap the "View All" button in a shadcn Dialog to show a popup */}
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-sm text-blue-600 hover:underline">
                View All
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
                  <DialogTitle className="text-lg font-bold">
                    All Appointments
                  </DialogTitle>
                </DialogHeader>

                {/* Body: show the entire list of sampleAppointments */}
                <div className="space-y-3 mt-2 max-h-[60vh] overflow-y-auto">
                  {sampleAppointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
                    >
                      {/* Left: Avatar + Name + Type */}
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          {appt.avatar ? (
                            <AvatarImage src={appt.avatar} alt={appt.name} />
                          ) : (
                            <AvatarFallback>
                              {appt.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          )}
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium text-sm">{appt.name}</span>
                          <span className="text-xs text-gray-500">{appt.type}</span>
                        </div>
                      </div>

                      {/* Right: Completed or Not */}
                      {appt.completed ? (
                        <div className="flex items-center space-x-2 text-sm">
                          <div className="w-3 h-3 rounded-full bg-[#E7FF6E]" />
                          <span className="text-black font-semibold">Completed</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2 text-sm">
                          <div className="w-3 h-3 rounded-full bg-gray-300" />
                          <span className="text-black">Not Completed</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </DialogContent>
            </DialogPortal>
          </Dialog>
        </div>

        <div className="w-full space-y-3">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appt) => (
              <div
                key={appt.id}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
              >
                {/* Left: Avatar + Name + Type */}
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    {appt.avatar ? (
                      <AvatarImage src={appt.avatar} alt={appt.name} />
                    ) : (
                      <AvatarFallback>
                        {appt.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">{appt.name}</span>
                    <span className="text-xs text-gray-500">{appt.type}</span>
                  </div>
                </div>

                {/* Right: Completed or Not */}
                {appt.completed ? (
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-3 h-3 rounded-full bg-[#E7FF6E]" />
                    <span className="text-black font-semibold">Completed</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-3 h-3 rounded-full bg-gray-300" />
                    <span className="text-black">Not Completed</span>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center text-sm text-gray-500">
              No appointments for this date.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
