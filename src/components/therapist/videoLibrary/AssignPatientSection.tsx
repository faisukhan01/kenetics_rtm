import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Search } from "lucide-react"

// ShadCN dialog imports
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"

// Example patients array. Replace with real data or fetch from API.
const patients = [
  { id: 1, name: "Rachel Greene", role: "Video Consultancy" },
  { id: 2, name: "Monica Geller", role: "Physical Therapy" },
  { id: 3, name: "Phoebe Buffay", role: "Rehabilitation" },
  { id: 4, name: "Joey Tribbiani", role: "Online Sessions" },
  { id: 5, name: "Ross Geller", role: "Recovery Specialist" },
]

export default function AssignPatientSection() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredPatients, setFilteredPatients] = useState(patients)
  const [selectedPatient, setSelectedPatient] = useState<number | null>(null)
  const [showDropdown, setShowDropdown] = useState(false)

  // NEW: state for showing the success dialog + storing assigned patient's name
  const [showSuccess, setShowSuccess] = useState(false)
  const [assignedName, setAssignedName] = useState("")

  // Filter the patient list whenever searchTerm changes
  useEffect(() => {
    if (!searchTerm) {
      setFilteredPatients(patients)
    } else {
      setFilteredPatients(
        patients.filter((p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }
  }, [searchTerm])

  const handleSelectPatient = (id: number) => {
    setSelectedPatient(id)
    setShowDropdown(false) // close the dropdown
  }

  const handleCancel = () => {
    // Cancel logic
    console.log("Appointment assignment canceled")
    setSelectedPatient(null)
    setSearchTerm("")
  }

  const handleAssign = () => {
    // Find the selected patient's name
    const selected = patients.find((p) => p.id === selectedPatient)
    if (selected) {
      console.log("Assigned to patient ID:", selectedPatient)
      // Show success popup
      setAssignedName(selected.name)  // store the name
      setShowSuccess(true)            // open the success dialog
    }
  }

  return (
    <div className="space-y-4">
      {/* Search Label */}
      <Label className="text-sm font-semibold">Search For Patient</Label>

      {/* Search Input + Dropdown */}
      <div className="relative">
        {/* Search Icon */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <Search className="w-4 h-4" />
        </div>

        {/* Search Input Field */}
        <Input
          type="text"
          placeholder="Search a patient..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setShowDropdown(true)}
          className="pl-8" // extra left padding to accommodate icon
        />

        {/* Dropdown List */}
        {showDropdown && (
          <div className="absolute w-full bg-white border border-gray-200 rounded-md shadow mt-1 z-10">
            {filteredPatients.length === 0 ? (
              <div className="p-2 text-sm text-gray-500">No results found</div>
            ) : (
              filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  onClick={() => handleSelectPatient(patient.id)}
                  className="
                    p-2 flex items-center justify-between
                    hover:bg-gray-100 cursor-pointer
                  "
                >
                  <div>
                    <p className="font-medium text-sm text-gray-800">
                      {patient.name}
                    </p>
                    <p className="text-xs text-gray-500">{patient.role}</p>
                  </div>
                  {/* Circle indicator */}
                  <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex items-center justify-center">
                    {selectedPatient === patient.id && (
                      <div className="w-2 h-2 bg-[#E7FF6E] rounded-full" />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Selected Patient (if any) */}
      {selectedPatient && (
        <div className="p-3 border border-gray-200 rounded-md flex items-center justify-between">
          <div>
            <p className="font-medium text-sm text-gray-800">
              {patients.find((p) => p.id === selectedPatient)?.name}
            </p>
            <p className="text-xs text-gray-500">
              {patients.find((p) => p.id === selectedPatient)?.role}
            </p>
          </div>
          {/* Circle indicator */}
          <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-[#E7FF6E] rounded-full" />
          </div>
        </div>
      )}

      {/* Footer Buttons */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          onClick={handleCancel}
          className="border border-gray-300 text-gray-700 hover:bg-gray-200"
        >
          Cancel
        </Button>
        <Button
          onClick={handleAssign}
          className="
            bg-[#E7FF6E]
            text-black
            hover:bg-black
            hover:text-[#E7FF6E]
            font-semibold
          "
        >
          Assign
        </Button>
      </div>

      {/* SUCCESS DIALOG: Only shows if showSuccess = true */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogPortal>
          <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />
          <DialogContent
            className="
              fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
              z-50 w-full max-w-[95vw] sm:max-w-sm bg-white p-6
              rounded-xl shadow-lg flex flex-col items-center
            "
          >
            <DialogHeader>
              <DialogTitle className="text-xl font-bold mb-2 text-center">
                Assigned Successfully!
              </DialogTitle>
            </DialogHeader>
            {/* Body: short success message referencing the patient's name */}
            <p className="text-sm text-gray-700 text-center mb-4">
              The exercise has been assigned to 
              <span className="font-medium"> {assignedName} </span>
              successfully.
            </p>
            {/* Single Close button */}
            <DialogClose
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
              OK
            </DialogClose>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
  )
}
