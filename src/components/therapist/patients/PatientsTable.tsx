import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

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
import { X } from "lucide-react"

interface Patient {
  patientId: string
  name: string
  gender: string
  age: number
  total: number
  lastSession: string
  adherenceRate: string
  assignedExercise: string
}

interface PatientsTableProps {
  patients: Patient[]
}

export default function PatientsTable({ patients }: PatientsTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      {/* Set a min-width so columns don’t squish on mobile */}
      <Table className="min-w-[1000px] text-sm">
        <TableHeader>
          <TableRow>
            <TableHead className="whitespace-nowrap">Patient ID</TableHead>
            <TableHead>Patient Name</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Last session</TableHead>
            <TableHead>Adherence Rate</TableHead>
            <TableHead>Assigned Exercise</TableHead>
            <TableHead>Video Analysis</TableHead>
            <TableHead>Profile</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {patients.map((patient) => (
            <TableRow key={patient.patientId}>
              <TableCell>{patient.patientId}</TableCell>
              <TableCell>{patient.name}</TableCell>
              <TableCell>{patient.gender}</TableCell>
              <TableCell>{patient.age}</TableCell>
              <TableCell>{patient.total}</TableCell>
              <TableCell>{patient.lastSession}</TableCell>
              <TableCell>{patient.adherenceRate}</TableCell>
              <TableCell>{patient.assignedExercise}</TableCell>

              {/* Video Analysis Column with Video Preview Popup */}
              <TableCell>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="
                        bg-[#E7FF6E] text-black
                        hover:bg-black hover:text-[#E7FF6E]
                        font-semibold px-4 py-1 rounded-full transition-colors
                      "
                    >
                      Video Preview
                    </Button>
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
                          Video Preview
                        </DialogTitle>
                      </DialogHeader>
                      {/* Assigned exercise label */}
                      <div className="mt-2">
                        <p className="text-sm font-medium text-gray-700">
                          Assigned Exercise: {patient.assignedExercise}
                        </p>
                      </div>
                      {/* Video preview placeholder */}
                      <div className="mt-4">
                        <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded">
                          <span className="text-gray-500 text-sm">
                            Video will be played here for {patient.name}
                          </span>
                        </div>
                      </div>
                      {/* Footer: Single Close button */}
                      <div className="mt-4 flex justify-end">
                        <DialogClose
                          className="
                            bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-black
                            px-4 py-2 rounded-full text-sm
                          "
                        >
                          Close
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </DialogPortal>
                </Dialog>
              </TableCell>

              {/* Profile Column with a Dialog for patient details */}
              <TableCell>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="
                        bg-[#E7FF6E] text-black
                        hover:bg-black hover:text-[#E7FF6E]
                        font-semibold px-4 py-1 rounded-full transition-colors
                      "
                    >
                      View
                    </Button>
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
                          Patient Details
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-2 space-y-3 text-sm text-gray-700">
                        <p><strong>Patient ID:</strong> {patient.patientId}</p>
                        <p><strong>Name:</strong> {patient.name}</p>
                        <p><strong>Gender:</strong> {patient.gender}</p>
                        <p><strong>Age:</strong> {patient.age}</p>
                        <p><strong>Total Sessions:</strong> {patient.total}</p>
                        <p><strong>Last Session:</strong> {patient.lastSession}</p>
                        <p><strong>Adherence Rate:</strong> {patient.adherenceRate}</p>
                        <p><strong>Assigned Exercise:</strong> {patient.assignedExercise}</p>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <DialogClose
                          className="
                            bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-black
                            px-4 py-2 rounded-full text-sm
                          "
                        >
                          Close
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </DialogPortal>
                </Dialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
