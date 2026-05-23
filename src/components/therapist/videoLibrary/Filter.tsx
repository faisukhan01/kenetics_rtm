import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const filters = [
  { name: "All", color: "bg-gray-200 text-black", hover: "hover:bg-gray-300" },
  { name: "Flexibility & Mobility", color: "bg-blue-100 text-blue-700", hover: "hover:bg-blue-200" },
  { name: "Strength Training", color: "bg-red-100 text-red-700", hover: "hover:bg-red-200" },
  { name: "Balance & Stability", color: "bg-green-100 text-green-700", hover: "hover:bg-green-200" },
  { name: "Endurance & Conditioning", color: "bg-purple-100 text-purple-700", hover: "hover:bg-purple-200" },
  { name: "Rehabilitation & Recovery", color: "bg-red-200 text-red-800", hover: "hover:bg-red-300" },
  { name: "Full-Body Program", color: "bg-green-200 text-green-800", hover: "hover:bg-green-300" },
];

export default function FilterSection({ onFilterChange }: { onFilterChange: (filter: string) => void }) {
  const [selected, setSelected] = useState("All");

  return (
    <div className="px-6 mt-4">
      {/* Desktop View (No Scroll) */}
      <div className="hidden md:flex flex-wrap gap-3">
        {filters.map((filter, index) => (
          <Badge
            key={index}
            onClick={() => {
              setSelected(filter.name);
              onFilterChange(filter.name);
            }}
            className={`px-4 py-2 text-sm md:text-base cursor-pointer transition-colors duration-200
                        ${selected === filter.name ? "border-2 border-black" : ""} ${filter.color} ${filter.hover}`}
          >
            {filter.name}
          </Badge>
        ))}
      </div>

      {/* Mobile View (Horizontal Scroll) */}
      <div className="md:hidden overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="flex space-x-3 py-2">
          {filters.map((filter, index) => (
            <Badge
              key={index}
              onClick={() => {
                setSelected(filter.name);
                onFilterChange(filter.name);
              }}
              className={`px-4 py-2 text-sm cursor-pointer transition-colors duration-200
                        ${selected === filter.name ? "border-2 border-black" : ""} ${filter.color} ${filter.hover}`}
            >
              {filter.name}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
