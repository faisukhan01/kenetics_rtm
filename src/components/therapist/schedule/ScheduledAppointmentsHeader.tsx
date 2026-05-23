import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Search } from "lucide-react"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Calendar } from "@/components/ui/calendar"

interface ScheduledAppointmentsHeaderProps {
  searchTerm: string
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>
  sortValue: string
  setSortValue: React.Dispatch<React.SetStateAction<string>>
  filterValue: string
  setFilterValue: React.Dispatch<React.SetStateAction<string>>
}

export default function ScheduledAppointmentsHeader({
  searchTerm,
  setSearchTerm,
  sortValue,
  setSortValue,
  filterValue,
  setFilterValue,
}: ScheduledAppointmentsHeaderProps) {
  const [open, setOpen] = useState(false)

  // Form states (example)
  const [patientName, setPatientName] = useState("")
  const [sessionType, setSessionType] = useState("")
  const [exerciseCategory, setExerciseCategory] = useState("")
  const [recurring, setRecurring] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [notes, setNotes] = useState("")

  // Sample options
  const patientOptions = ["Select Patient", "Alexander", "Charles", "Maria", "Robert"]
  const sessionOptions = ["Session Type", "Online", "Physical"]
  const exerciseOptions = [
    "Select Exercise",
    "Upper Body Exercise",
    "Lower Body Exercise",
    "Balance Exercise",
    "Flexibility and Mobility",
  ]

  // Reset form helper
  const resetForm = () => {
    setPatientName("")
    setSessionType("")
    setExerciseCategory("")
    setRecurring(false)
    setSelectedDate(new Date())
    setNotes("")
  }

  // Handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }
  const handleDelete = () => {
    console.log("Appointment deleted!")
    setOpen(false)
    resetForm()
  }
  const handleSave = () => {
    console.log("Appointment saved!", {
      patientName,
      sessionType,
      exerciseCategory,
      recurring,
      selectedDate,
      notes,
    })
    setOpen(false)
    resetForm()
  }

  return (
    // **Container** with mobile (flex-col) vs. desktop (flex-row)
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 w-full">
      {/* Row 1 (on mobile): Search + Sort + Filter */}
      <div className="flex flex-col md:flex-row items-center gap-4 w-full">
        {/* Search Bar */}
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search a patient"
            value={searchTerm}
            onChange={handleSearchChange}
            className="pl-10 pr-3 py-2 rounded-full text-sm w-full"
          />
        </div>

        {/* Sort + Filter */}
        <div className="flex items-center gap-4">
          <Select value={sortValue} onValueChange={setSortValue}>
            <SelectTrigger className="bg-white border border-gray-300 text-sm rounded-full py-2 px-4">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="time">Time</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterValue} onValueChange={setFilterValue}>
            <SelectTrigger className="bg-white border border-gray-300 text-sm rounded-full py-2 px-4">
              <SelectValue placeholder="Filter by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="upcoming">Upcoming</SelectItem>
              <SelectItem value="past">Past</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 2 on mobile (Add Appointment in next row, right-aligned),
          or same row on desktop */}
      <div className="flex md:ml-auto md:mt-0 mt-2 justify-end w-full md:w-auto">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="
                bg-[#E7FF6E] text-black
                hover:bg-black hover:text-[#E7FF6E]
                rounded-full px-6 py-2 font-semibold
              "
            >
              Add Appointment +
            </Button>
          </DialogTrigger>

          <DialogContent
            className="
              w-full
              max-w-[95vw]
              sm:max-w-2xl
              max-h-[90vh]
              overflow-y-auto
              rounded-xl
              p-4
              md:p-6
              shadow-lg
              font-sans
            "
          >
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-800">
                Add Appointment
              </DialogTitle>
            </DialogHeader>

            {/* Main Content: Left side (form) + Right side (calendar) */}
            <div 
              className="
                flex
                flex-col
                md:flex-row
                md:justify-center
                gap-6
                mt-2
                w-full
              "
            >
              {/* LEFT SIDE FORM */}
              <div className="flex-1 w-full space-y-4">
                {/* Patient Name */}
                <div>
                  <Label htmlFor="patientName" className="text-sm font-medium">
                    Patient Name
                  </Label>
                  <Select value={patientName} onValueChange={setPatientName}>
                    <SelectTrigger className="mt-1 w-full">
                      <SelectValue placeholder="Select Patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patientOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Session Type */}
                <div>
                  <Label htmlFor="sessionType" className="text-sm font-medium">
                    Session
                  </Label>
                  <Select value={sessionType} onValueChange={setSessionType}>
                    <SelectTrigger className="mt-1 w-full">
                      <SelectValue placeholder="Session Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {sessionOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Exercise Category (optional) */}
                <div>
                  <Label htmlFor="exerciseCategory" className="text-sm font-medium">
                    Exercise Category
                  </Label>
                  <Select
                    value={exerciseCategory}
                    onValueChange={setExerciseCategory}
                  >
                    <SelectTrigger className="mt-1 w-full">
                      <SelectValue placeholder="Select Exercise" />
                    </SelectTrigger>
                    <SelectContent>
                      {exerciseOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Recurring Session */}
                <div className="flex items-center space-x-2 mt-2">
                  <Label className="text-sm font-medium">Recurring Session</Label>
                  <Switch
                    checked={recurring}
                    onCheckedChange={setRecurring}
                    className="data-[state=checked]:bg-[#E7FF6E]"
                  />
                </div>
              </div>

              {/* RIGHT SIDE: Calendar */}
              <div className="flex-1 w-full md:w-auto flex flex-col items-center">
                <Label className="text-sm font-bold mb-2 block">
                  Select Date
                </Label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="border rounded-md p-2"
                />
              </div>
            </div>

            {/* Additional Notes */}
            <div className="mt-6 flex flex-col w-full">
              <Label htmlFor="notes" className="text-sm font-medium mb-1">
                Additional Notes
              </Label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter any additional information..."
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E7FF6E] w-full"
                rows={4}
              />
            </div>

            {/* Footer Buttons */}
            <div className="mt-6 flex items-center justify-end gap-4">
              <Button
                variant="outline"
                className="border border-gray-300 text-gray-700 hover:bg-gray-200"
                onClick={() => {
                  console.log("Appointment deleted!")
                  setOpen(false)
                  resetForm()
                }}
              >
                Delete Appointment
              </Button>

              <Button
                onClick={() => {
                  console.log("Appointment saved!", {
                    patientName,
                    sessionType,
                    exerciseCategory,
                    recurring,
                    selectedDate,
                    notes,
                  })
                  setOpen(false)
                  resetForm()
                }}
                className="
                  bg-[#E7FF6E]
                  text-black
                  hover:bg-black
                  hover:text-[#E7FF6E]
                  font-semibold
                  px-6
                "
              >
                Save
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
