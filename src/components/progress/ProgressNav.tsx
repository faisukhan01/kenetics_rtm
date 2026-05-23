import { Button } from "@/components/ui/button";

const tabs = ["Strength", "Range of Motion", "Balance", "Flexibility"]; // ✅ Updated here

export default function ProgressNav({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  return (
    <div className="w-full flex justify-center p-3">
      {/* Container for horizontal scrolling if needed */}
      <div className="overflow-x-auto whitespace-nowrap">
        {/* Inline-flex ensures a single row */}
        <div className="inline-flex space-x-3">
          {tabs.map((tab) => (
            <Button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 
                ${
                  activeTab === tab
                    ? "bg-[#E7FF6E] text-black shadow-md"
                    : "bg-white text-gray-600 border border-gray-300"
                } 
                hover:bg-[#E7FF6E] hover:text-black
              `}
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
