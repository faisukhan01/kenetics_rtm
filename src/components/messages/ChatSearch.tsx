import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function ChatSearch({
  searchTerm,
  setSearchTerm,
}: {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}) {
  return (
    <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
      <Input
        type="text"
        placeholder="Search exercises..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:border-[#E7FF6E] focus:ring-[#E7FF6E] transition-all"
      />
    </div>
  );
}
