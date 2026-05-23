import { Button } from "@/components/ui/button";

const filters = ["All", "Unread", "Favorites", "Groups"];

export default function ChatFilters({
  selectedFilter,
  setSelectedFilter,
}: {
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 my-4">
      {filters.map((filter) => (
        <Button
          key={filter}
          onClick={() => setSelectedFilter(filter)}
          className={`px-4 py-1 rounded-full text-sm font-medium transition-all duration-300 
            ${
              selectedFilter === filter
                ? "bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E]"
                : "bg-black text-[#E7FF6E] hover:bg-gray-900 border border-gray-700"
            }
          `}
        >
          {filter}
        </Button>
      ))}
    </div>
  );
}
