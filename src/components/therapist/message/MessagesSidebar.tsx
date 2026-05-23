import { useState } from "react";
import ChatSearch from "./ChatSearch";
import ChatFilters from "./ChatFilters";
import ChatList from "./ChatList";
import { MoreHorizontal, Plus } from "lucide-react";

export default function MessagesSidebar({ setSelectedChat }: { setSelectedChat: (chat: any) => void }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  return (
    <div className="w-full md:w-96 bg-white border-r border-gray-300 p-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
      </div>

      {/* Search Bar */}
      <ChatSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* Filters */}
      <ChatFilters selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />

      {/* Chat List (Fixed Height) */}
      <div className="overflow-y-auto flex-grow">
        {/* ✅ Now Chat List Updates Chat Window */}
        <ChatList searchTerm={searchTerm} selectedFilter={selectedFilter} setSelectedChat={setSelectedChat} />
      </div>
    </div>
  );
}
