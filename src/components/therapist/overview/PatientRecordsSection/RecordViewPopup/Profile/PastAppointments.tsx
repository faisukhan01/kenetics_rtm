import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ChevronsLeft, ChevronsRight } from "lucide-react"

// Sample data
const appointmentsData = [
  { dateTime: "Dec 22, 2024, 10:00 AM", therapistName: "John Doe", appointmentType: "Physical Therapy" },
  { dateTime: "Dec 23, 2024, 3:00 PM", therapistName: "Rachel Greene", appointmentType: "In-Person" },
  { dateTime: "Dec 25, 2024, 11:30 AM", therapistName: "Karina", appointmentType: "Strength Training" },
  { dateTime: "Dec 27, 2024, 2:00 PM", therapistName: "Rachel Blue", appointmentType: "In-Person" },
  { dateTime: "Dec 29, 2024, 9:00 AM", therapistName: "Ben Ten", appointmentType: "Virtual" },
]

export default function PastAppointments() {
  return (
    // Set to full width on desktop instead of 75%
    <div className="w-full md:w-full">
      <Card className="rounded-xl shadow-lg">
        {/* Card Header: Heading left, arrow icons right */}
        <CardHeader className="p-3">
          <div className="flex items-center justify-between w-full">
            <CardTitle className="text-md font-bold">Past appointments</CardTitle>
            <div className="flex gap-2">
              <button className="text-gray-500 hover:text-black transition-colors">
                <ChevronsLeft className="w-5 h-5" />
              </button>
              <button className="text-gray-500 hover:text-black transition-colors">
                <ChevronsRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </CardHeader>

        {/* Card Content with increased text size */}
        <CardContent className="p-4">
          <Table className="table-auto w-full text-sm">
            <TableHeader>
              <TableRow>
                <TableHead>Date &amp; Time</TableHead>
                <TableHead>Therapist Name</TableHead>
                <TableHead>Appointment Type</TableHead>
                <TableHead className="text-right">Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointmentsData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.dateTime}</TableCell>
                  <TableCell>{item.therapistName}</TableCell>
                  <TableCell>{item.appointmentType}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      className="
                        bg-[#E7FF6E] text-black
                        hover:bg-black hover:text-[#E7FF6E]
                        font-semibold px-4 py-1
                        rounded-full transition-colors
                      "
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
