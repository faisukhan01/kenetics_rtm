import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// NEW dialog imports
import {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog"

const appointments = [
  { date: "Dec 22, 2024, 10:00 AM", therapist: "John Doe", type: "Virtual", status: "Confirmed" },
  { date: "Dec 23, 2024, 3:00 PM", therapist: "Rachel Greene", type: "In-Person", status: "Confirmed" },
  { date: "Dec 25, 2024, 11:30 AM", therapist: "Karina", type: "Virtual", status: "Confirmed" },
  { date: "Dec 27, 2024, 2:00 PM", therapist: "Rachel Blue", type: "In-Person", status: "Confirmed" },
  { date: "Dec 30, 2024, 9:00 AM", therapist: "Ben Ten", type: "Virtual", status: "Confirmed" },
]

const itemsPerPage = 5

export default function UpcomingAppointments() {
  const [currentPage, setCurrentPage] = useState(0)

  const paginatedData = appointments.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  )

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1)
  }

  const handleNext = () => {
    if ((currentPage + 1) * itemsPerPage < appointments.length) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div className="mt-6 px-4 sm:px-6">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-300 p-6">
        {/* Title & Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-3 sm:space-y-0">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
            Upcoming Appointments
          </h3>
          <div className="flex space-x-2">
            <button
              onClick={handlePrev}
              disabled={currentPage === 0}
              className={`
                p-2 rounded-full bg-gray-200 hover:bg-gray-400 transition
                ${currentPage === 0 ? "opacity-50 cursor-not-allowed" : ""}
              `}
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={handleNext}
              disabled={(currentPage + 1) * itemsPerPage >= appointments.length}
              className={`
                p-2 rounded-full bg-gray-200 hover:bg-gray-400 transition
                ${
                  (currentPage + 1) * itemsPerPage >= appointments.length
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }
              `}
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Responsive Table Section */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm font-semibold">
                <th className="p-3 text-left">Date & Time</th>
                <th className="p-3 text-left">Therapist Name</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((appointment, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-300 hover:bg-gray-50 transition"
                >
                  <td className="p-3 whitespace-nowrap">{appointment.date}</td>
                  <td className="p-3 whitespace-nowrap">{appointment.therapist}</td>
                  <td className="p-3 whitespace-nowrap">{appointment.type}</td>
                  <td className="p-3 whitespace-nowrap">{appointment.status}</td>
                  <td className="p-3">
                    {/* Wrap "View" button in a ShadCN dialog to show a popup */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className="
                            bg-[#E7FF6E]
                            text-black
                            px-4 py-1
                            rounded-md
                            shadow-md
                            hover:bg-[#d5f144]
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
                            <DialogTitle className="text-lg font-bold text-gray-900">
                              Appointment Details
                            </DialogTitle>
                          </DialogHeader>
                          {/* Appointment info */}
                          <div className="mt-2 space-y-2 text-sm text-gray-700">
                            <p>
                              <strong>Date & Time:</strong> {appointment.date}
                            </p>
                            <p>
                              <strong>Therapist:</strong> {appointment.therapist}
                            </p>
                            <p>
                              <strong>Type:</strong> {appointment.type}
                            </p>
                            <p>
                              <strong>Status:</strong> {appointment.status}
                            </p>
                          </div>
                          {/* Single close button */}
                          <div className="mt-4 flex justify-end">
                            <DialogClose
                              className="
                                bg-gray-200 text-gray-700
                                hover:bg-gray-300 hover:text-black
                                px-4 py-2 rounded-full text-sm
                              "
                            >
                              Close
                            </DialogClose>
                          </div>
                        </DialogContent>
                      </DialogPortal>
                    </Dialog>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}
