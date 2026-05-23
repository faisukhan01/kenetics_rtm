import { useState } from "react"
import {
  DialogPortal,
  DialogOverlay,
  DialogContent,
} from "@/components/ui/dialog"
import Nav from "./Nav"
import Profile from "./Profile/Profile"
import Adherence from "./Adherence/Adherence"
import Exercise from "./Exercise/Exercise"
import Recommendations from "./Recommendations/Recommendations"

export default function RecordViewPopup() {
  const [activeTab, setActiveTab] = useState("profile")

  return (
    <DialogPortal>
      <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />

      <DialogContent
        className="
          fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50
          w-full max-w-[95vw] sm:max-w-4xl
          bg-white p-4 sm:p-6 rounded-xl shadow-lg
          overflow-y-auto max-h-[90vh]
        "
      >
        {/* Internal container to ensure proper vertical spacing on smaller devices */}
        <div className="flex flex-col gap-4">
          {/* Navigation Bar */}
          <Nav activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Conditional Content Rendering */}
          {activeTab === "profile" && <Profile />}
          {activeTab === "adherence" && <Adherence />}
          {activeTab === "exercise" && <Exercise />}
          {activeTab === "recommendations" && <Recommendations />}
        </div>
      </DialogContent>
    </DialogPortal>
  )
}
