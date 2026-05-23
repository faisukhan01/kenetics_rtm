import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const chatData = [
  { id: 1, name: "David Smith", message: "Please review my session notes.", unread: 3, time: "11:19 AM", avatar: "/avatar1.png" },
  { id: 2, name: "Olivia Brown", message: "Can I reschedule my appointment?", unread: 3, time: "11:19 AM", avatar: "/avatar2.png" },
  { id: 3, name: "William Johnson", message: "I need help with the last exercise.", unread: 0, time: "11:19 AM", avatar: "/avatar3.png" },
  { id: 4, name: "Emma Wilson", message: "Thanks for your feedback!", unread: 0, time: "11:19 AM", avatar: "/avatar4.png" },
  { id: 5, name: "Henry Taylor", message: "When is my next session?", unread: 3, time: "11:19 AM", avatar: "/avatar5.png" },
];

export default function ChatList({
  searchTerm,
  selectedFilter,
  setSelectedChat,
}: {
  searchTerm: string;
  selectedFilter: string;
  setSelectedChat: (chat: any) => void;
}) {
  const filteredChats = chatData.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedFilter === "All" ||
        (selectedFilter === "Unread" && chat.unread > 0) ||
        (selectedFilter === "Favorites" && chat.unread > 2) ||
        (selectedFilter === "Groups" && chat.unread > 1))
  );

  return (
    <div className="space-y-4 w-full px-2 sm:px-4">
      {filteredChats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => setSelectedChat(chat)}
          className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-all"
        >
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={chat.avatar} alt={chat.name} />
              <AvatarFallback>{chat.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{chat.name}</h3>
              <p className="text-gray-600 text-sm">{chat.message}</p>
            </div>
          </div>
          <div className="text-right">
            {chat.unread > 0 && (
              <span className="bg-[#E7FF6E] text-black text-xs font-semibold px-2 py-1 rounded-full">
                {chat.unread}
              </span>
            )}
            <p className="text-gray-500 text-xs">{chat.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
