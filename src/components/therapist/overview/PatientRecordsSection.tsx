import { useState, useMemo } from "react"

// ShadCN/UI imports
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Import Dialog
import { Dialog, DialogTrigger } from "@/components/ui/dialog"

// Import your RecordViewPopup
import RecordViewPopup from "@/components/therapist/overview/PatientRecordsSection/RecordViewPopup/RecordViewPopup"

// Sample patient data
const initialPatients = [
  { id: 590, name: "John Doe", adherence: "Low", lastSession: "5 days ago" },
  { id: 800, name: "Rachel Greene", adherence: "Medium", lastSession: "3 days ago" },
  { id: 830, name: "Karina", adherence: "High", lastSession: "Last week" },
  { id: 320, name: "Ben Ten", adherence: "Low", lastSession: "2 days ago" },
  { id: 913, name: "Gowon Kelvin", adherence: "Medium", lastSession: "5 days ago" },
  { id: 210, name: "Emma Wilson", adherence: "High", lastSession: "Yesterday" },
]

export default function PatientRecordsSection() {
  // Search, sort, filter state
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"id-asc" | "id-desc" | "name-asc" | "name-desc">("id-asc")
  const [filterBy, setFilterBy] = useState<"All" | "Low" | "Medium" | "High">("All")

  // Filter & sort logic
  const filteredAndSortedPatients = useMemo(() => {
    let data = initialPatients.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (filterBy !== "All") {
      data = data.filter((p) => p.adherence === filterBy)
    }

    data.sort((a, b) => {
      switch (sortBy) {
        case "id-asc":
          return a.id - b.id
        case "id-desc":
          return b.id - a.id
        case "name-asc":
          return a.name.localeCompare(b.name)
        case "name-desc":
          return b.name.localeCompare(a.name)
        default:
          return 0
      }
    })

    return data
  }, [searchTerm, sortBy, filterBy])

  return (
    <Card className="rounded-2xl shadow-lg">
      {/* Card Header */}
      <CardHeader>
        <CardTitle className="text-lg font-bold">Patient Records</CardTitle>
      </CardHeader>

      {/* Card Content */}
      <CardContent className="space-y-4">
        {/* Top Controls: Search, Sort By, Filter By */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <Input
              type="text"
              placeholder="Search a Patient"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Sort By */}
          <Select
            onValueChange={(val) =>
              setSortBy(val as "id-asc" | "id-desc" | "name-asc" | "name-desc")
            }
            value={sortBy}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="id-asc">ID Asc</SelectItem>
              <SelectItem value="id-desc">ID Desc</SelectItem>
              <SelectItem value="name-asc">Name Asc</SelectItem>
              <SelectItem value="name-desc">Name Desc</SelectItem>
            </SelectContent>
          </Select>

          {/* Filter By */}
          <Select
            onValueChange={(val) => setFilterBy(val as "All" | "Low" | "Medium" | "High")}
            value={filterBy}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Filter By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Patient ID</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Adherence Indicator</TableHead>
                <TableHead>Last Session</TableHead>
                <TableHead className="w-[120px] text-right">Profile</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedPatients.length > 0 ? (
                filteredAndSortedPatients.map((patient) => (
                  <TableRow key={patient.id}>
                    <TableCell>{patient.id}</TableCell>
                    <TableCell>{patient.name}</TableCell>
                    <TableCell>{patient.adherence}</TableCell>
                    <TableCell>{patient.lastSession}</TableCell>
                    <TableCell className="text-right">
                      {/* Wrap "View" button + RecordViewPopup in a <Dialog> */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E] text-sm">
                            View
                          </Button>
                        </DialogTrigger>
                        {/* The RecordViewPopup's content goes here */}
                        <RecordViewPopup />
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500">
                    No patients found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
