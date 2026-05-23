import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, MoreVertical, ChevronLeft } from "lucide-react";

interface ChatHeaderProps {
  selectedChat: {
    name: string;
    avatar: string;
  } | null;
  onBack?: () => void; // Optional back function if needed
}

export default function ChatHeader({ selectedChat, onBack }: ChatHeaderProps) {
  if (!selectedChat) return null;

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300 bg-white">
      {/* Left Section: Back Arrow + Avatar + Name */}
      <div className="flex items-center space-x-2">
        {/* Back Arrow Button (conditionally rendered if you want to hide on desktop) */}
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-black focus:outline-none"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Avatar & Name */}
        <Avatar className="w-10 h-10">
          <AvatarImage src={selectedChat.avatar} alt={selectedChat.name} />
          <AvatarFallback>{selectedChat.name[0]}</AvatarFallback>
        </Avatar>
        <h3 className="font-semibold text-base sm:text-lg">
          {selectedChat.name}
        </h3>
      </div>

      {/* Right Section: Search & More Options */}
      <div className="flex items-center space-x-4 text-gray-600">
        <Search className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer hover:text-black" />
        <MoreVertical className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer hover:text-black" />
      </div>
    </div>
  );
}
