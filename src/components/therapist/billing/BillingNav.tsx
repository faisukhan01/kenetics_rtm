import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils" // or your classnames utility

interface BillingNavProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function BillingNav({ activeTab, setActiveTab }: BillingNavProps) {
  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
  }

  return (
    <div className="flex justify-center gap-4 my-4">
      {/* Onboarding/Patient Use */}
      <Button
        onClick={() => handleTabChange("onboarding")}
        className={cn(
          "px-4 py-2 text-sm rounded-full border border-gray-300 transition-colors shadow-none focus:shadow-none",
          activeTab === "onboarding"
            ? "bg-[#E7FF6E] text-black border-transparent hover:bg-[#E7FF6E]"
            : "bg-white text-black hover:bg-[#E7FF6E] hover:text-black"
        )}
      >
        Onboarding/Patient Use
      </Button>

      {/* Clinician Monitoring */}
      <Button
        onClick={() => handleTabChange("clinician")}
        className={cn(
          "px-4 py-2 text-sm rounded-full border border-gray-300 transition-colors shadow-none focus:shadow-none",
          activeTab === "clinician"
            ? "bg-[#E7FF6E] text-black border-transparent hover:bg-[#E7FF6E]"
            : "bg-white text-black hover:bg-[#E7FF6E] hover:text-black"
        )}
      >
        Clinician Monitoring
      </Button>

      {/* Documentation */}
      <Button
        onClick={() => handleTabChange("documentation")}
        className={cn(
          "px-4 py-2 text-sm rounded-full border border-gray-300 transition-colors shadow-none focus:shadow-none",
          activeTab === "documentation"
            ? "bg-[#E7FF6E] text-black border-transparent hover:bg-[#E7FF6E]"
            : "bg-white text-black hover:bg-[#E7FF6E] hover:text-black"
        )}
      >
        Documentation
      </Button>
    </div>
  )
}
