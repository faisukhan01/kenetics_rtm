import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"
import { Check, X } from "lucide-react"

// Example data for demonstration
const monitoringData = [
  {
    firstName: "Frank",
    lastName: "Decker",
    billingCycleStart: "12/20/2023",
    billingCycleEnd: "12/20/2023",
    patientActivity: 20,
    minutesSpent: 3801,
    minutesNeededFirst20: 20,
    minutesNeededNext20: 0,
    daysLeft: 29,
    status: "Ready to Bill",
  },
  {
    firstName: "Frank",
    lastName: "Decker",
    billingCycleStart: "12/20/2023",
    billingCycleEnd: "12/20/2023",
    patientActivity: 20,
    minutesSpent: 1521,
    minutesNeededFirst20: 20,
    minutesNeededNext20: 0,
    daysLeft: 29,
    status: "Ready to Bill",
  },
  {
    firstName: "Frank",
    lastName: "Decker",
    billingCycleStart: "12/20/2023",
    billingCycleEnd: "12/20/2023",
    patientActivity: 20,
    minutesSpent: 3945,
    minutesNeededFirst20: 20,
    minutesNeededNext20: 0,
    daysLeft: 29,
    status: "Ready to Bill",
  },
  {
    firstName: "Frank",
    lastName: "Decker",
    billingCycleStart: "12/20/2023",
    billingCycleEnd: "12/20/2023",
    patientActivity: 20,
    minutesSpent: 2670,
    minutesNeededFirst20: 20,
    minutesNeededNext20: 0,
    daysLeft: 29,
    status: "Ready to Bill",
  },
  {
    firstName: "Frank",
    lastName: "Decker",
    billingCycleStart: "12/20/2023",
    billingCycleEnd: "12/20/2023",
    patientActivity: 20,
    minutesSpent: 3102,
    minutesNeededFirst20: 20,
    minutesNeededNext20: 0,
    daysLeft: 29,
    status: "Ready to Bill",
  },
]

export default function ClinicianMonitoringTable() {
  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[1100px] text-sm">
        <TableHeader>
          <TableRow className="bg-gray-100">
            <TableHead>First Name</TableHead>
            <TableHead>Last Name</TableHead>
            <TableHead>Billing Cycle Start (Monthly)</TableHead>
            <TableHead>Billing Cycle End</TableHead>
            <TableHead>Patient Activity</TableHead>
            <TableHead>Minutes Spent</TableHead>
            <TableHead>Minutes Needed (1st 20 Min)</TableHead>
            <TableHead>Minutes Needed (Next 20 Min)</TableHead>
            <TableHead>Days Left in Cycle</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {monitoringData.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.firstName}</TableCell>
              <TableCell>{item.lastName}</TableCell>
              <TableCell>{item.billingCycleStart}</TableCell>
              <TableCell>{item.billingCycleEnd}</TableCell>

              {/* Patient Activity Pill with increased width */}
              <TableCell>
                <div className="inline-block bg-blue-500 text-white px-12 py-1 text-center rounded-full">
                  {item.patientActivity}
                </div>
              </TableCell>

              <TableCell>{item.minutesSpent}</TableCell>
              <TableCell>{item.minutesNeededFirst20}</TableCell>
              <TableCell>{item.minutesNeededNext20}</TableCell>
              <TableCell>{item.daysLeft}</TableCell>
              <TableCell>{item.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
