import { Button } from "@/components/ui/button"

interface NavProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function Nav({ activeTab, setActiveTab }: NavProps) {
  const baseClasses =
    "px-4 py-2 rounded-full border border-gray-300 text-sm transition-colors focus:outline-none"
  const activeClasses =
    "bg-[#E7FF6E] text-black border-transparent hover:bg-[#E7FF6E] hover:text-black"
  const inactiveClasses =
    "bg-white text-black hover:bg-[#E7FF6E] hover:text-black"

  return (
    <div className="flex justify-center gap-2 mb-4">
      {/* Profile */}
      <Button
        onClick={() => setActiveTab("profile")}
        className={`${baseClasses} ${activeTab === "profile" ? activeClasses : inactiveClasses}`}
      >
        Profile
      </Button>

      {/* Adherence */}
      <Button
        onClick={() => setActiveTab("adherence")}
        className={`${baseClasses} ${activeTab === "adherence" ? activeClasses : inactiveClasses}`}
      >
        Adherence
      </Button>

      {/* Exercise */}
      <Button
        onClick={() => setActiveTab("exercise")}
        className={`${baseClasses} ${activeTab === "exercise" ? activeClasses : inactiveClasses}`}
      >
        Exercise
      </Button>

      {/* Recommendations */}
      <Button
        onClick={() => setActiveTab("recommendations")}
        className={`${baseClasses} ${activeTab === "recommendations" ? activeClasses : inactiveClasses}`}
      >
        Recommendations
      </Button>
    </div>
  )
}
