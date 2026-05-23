import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
} from "@/components/ui/dialog"

export default function CreateRecord() {
  const [dateOfService, setDateOfService] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [patientName, setPatientName] = useState("")
  const [clinicianName, setClinicianName] = useState("")
  const [rtmActivity, setRtmActivity] = useState("") // New state for RTM Activity
  const [additionalInfo, setAdditionalInfo] = useState("")

  return (
    <div className="flex justify-end">
      <Dialog>
        <DialogTrigger asChild>
          <Button
            className="
              bg-[#E7FF6E] text-black
              hover:bg-black hover:text-[#E7FF6E]
              rounded-full px-6 py-2 font-semibold
            "
          >
            Create New Record
          </Button>
        </DialogTrigger>

        <DialogPortal>
          <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />

          <DialogContent
            className="
              fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50
              w-full max-w-[95vw] md:max-w-2xl bg-white p-4 md:p-6 rounded-xl shadow-lg
              overflow-y-auto max-h-[90vh]
            "
          >
            {/* Title & Subtitle */}
            <h2 className="text-xl font-bold text-gray-800">Patient Interaction</h2>
            <p className="text-sm text-gray-500 mb-4">Documentation Form</p>

            {/* Date and Time Fields */}
            <Label className="font-semibold text-gray-700 mb-1">Date and Time</Label>
            <div className="flex flex-col md:flex-row md:items-center w-full gap-2 md:gap-4 mb-4">
              {/* Date of Service */}
              <div className="flex-1 w-full">
                <Label htmlFor="dateOfService" className="text-sm text-gray-600">
                  Date of Service
                </Label>
                <Input
                  id="dateOfService"
                  type="date"
                  value={dateOfService}
                  onChange={(e) => setDateOfService(e.target.value)}
                  className="mt-1 w-full"
                />
              </div>

              {/* Start Time */}
              <div className="flex-1 w-full">
                <Label htmlFor="startTime" className="text-sm text-gray-600">
                  Start Time
                </Label>
                <Input
                  id="startTime"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="mt-1 w-full"
                />
              </div>

              {/* End Time */}
              <div className="flex-1 w-full">
                <Label htmlFor="endTime" className="text-sm text-gray-600">
                  End Time
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="mt-1 w-full"
                />
              </div>
            </div>

            {/* Patient & Clinician Info */}
            <Label className="font-semibold text-gray-700 mb-1">
              Patient and Clinician Info
            </Label>
            <div className="flex flex-col md:flex-row md:items-center w-full gap-2 md:gap-4 mb-4">
              {/* Patient Name */}
              <div className="flex-1 w-full">
                <Label htmlFor="patientName" className="text-sm text-gray-600">
                  Patient Name
                </Label>
                <Input
                  id="patientName"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="mt-1 w-full"
                />
              </div>

              {/* Clinician Name */}
              <div className="flex-1 w-full">
                <Label htmlFor="clinicianName" className="text-sm text-gray-600">
                  Clinician Name
                </Label>
                <Input
                  id="clinicianName"
                  value={clinicianName}
                  onChange={(e) => setClinicianName(e.target.value)}
                  className="mt-1 w-full"
                />
              </div>
            </div>

            {/* RTM Activity Field */}
            <Label className="font-semibold text-gray-700 mb-1">
              RTM Activity
            </Label>
            <Input
              id="rtmActivity"
              type="text"
              value={rtmActivity}
              onChange={(e) => setRtmActivity(e.target.value)}
              className="mt-1 mb-4 w-full"
              placeholder="Enter RTM Activity"
            />

            {/* Additional Information */}
            <Label className="font-semibold text-gray-700 mb-1">
              Additional Information
            </Label>
            <Textarea
              placeholder="Enter additional notes or comments about the interaction..."
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              className="mt-1 mb-6 w-full"
              rows={4}
            />

            {/* Add Record Button */}
            <div className="flex justify-end">
              <Button
                className="
                  bg-[#E7FF6E] text-black
                  hover:bg-black hover:text-[#E7FF6E]
                  font-semibold rounded-full px-6 py-2
                  flex items-center gap-2
                "
              >
                <Plus className="w-4 h-4" />
                Add Record
              </Button>
            </div>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
  )
}
