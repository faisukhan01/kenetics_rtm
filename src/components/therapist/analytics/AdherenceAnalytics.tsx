import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Dialog imports from ShadCN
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
import { CheckCircle } from "lucide-react"

// Example data
const adherenceData = [
  { level: "LOW", value: 40, correctness: "Incorrect" },
  { level: "Medium", value: 85, correctness: "Correct" },
  { level: "HIGH", value: 50, correctness: "Correct" },
]

export default function AdherenceAnalytics() {
  // Track whether to show the "Awesome" success dialog
  const [showSuccess, setShowSuccess] = useState(false)

  // When user clicks "Send Now," show the success popup
  const handleSendNow = () => {
    setShowSuccess(true)
  }

  return (
    <>
      {/* "Awesome" success dialog (second dialog) */}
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
            {/* No extra close icon here; rely on the "OK" button */}
            <CheckCircle className="w-16 h-16 text-green-500 mb-3" />
            <h2 className="text-xl font-bold mb-2">Awesome!</h2>
            <p className="text-sm text-gray-600 text-center mb-4">
              Your alerts have been sent successfully.<br />
              Check your email for details.
            </p>
            {/* "OK" button closes the success dialog */}
            <DialogClose asChild>
              <Button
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
              </Button>
            </DialogClose>
          </DialogContent>
        </DialogPortal>
      </Dialog>

      {/* Main AdherenceAnalytics card */}
      <Card className="rounded-2xl shadow-lg w-full mt-8">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Adherence Analytics</CardTitle>
        </CardHeader>

        <CardContent className="overflow-x-auto space-y-3">
          {adherenceData.map((item, idx) => (
            <div
              key={idx}
              className="min-w-[400px] flex items-center gap-4 flex-nowrap"
            >
              {/* Adherence label */}
              <span className="w-14 font-semibold">{item.level}</span>

              {/* Manual progress bar with #E7FF6E fill */}
              <div className="relative flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-[#E7FF6E]"
                  style={{ width: `${item.value}%` }}
                />
              </div>

              {/* Percentage & correctness */}
              <span className="whitespace-nowrap text-sm font-medium">
                {item.value}% {item.correctness}
              </span>

              {/* "Send alerts" button with confirm dialog */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E]">
                    Send alerts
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
                        Send Alerts Confirmation
                      </DialogTitle>
                      {/* Removed manual close icon here */}
                    </DialogHeader>
                    <div className="mt-2 space-y-3">
                      <p className="text-sm text-gray-700">
                        You are about to send alerts for <strong>{item.level}</strong>{" "}
                        adherence ( {item.value}% {item.correctness} ). 
                        Are you sure you want to proceed?
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      {/* "Cancel" just closes this dialog */}
                      <DialogClose
                        className="
                          bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-black
                          px-4 py-2 rounded-full text-sm
                        "
                      >
                        Cancel
                      </DialogClose>
                      {/* 
                        "Send Now" -> closes this dialog 
                        -> triggers "showSuccess" to show the success alert.
                      */}
                      <DialogClose asChild>
                        <Button
                          onClick={() => handleSendNow()}
                          className="
                            bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E]
                            px-4 py-2 rounded-full text-sm font-semibold transition-colors
                          "
                        >
                          Send Now
                        </Button>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </DialogPortal>
              </Dialog>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  )
}
