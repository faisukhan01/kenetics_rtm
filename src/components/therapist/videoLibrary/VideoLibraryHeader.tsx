import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function VideoLibraryHeader() {
  return (
    <div className="space-y-3">
      {/* Heading */}

      {/* Search Bar */}
      <div className="relative w-full max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          type="text"
          placeholder="Search exercises..."
          className="pl-10 pr-3 py-2 rounded-md w-full"
        />
      </div>
    </div>
  )
}
