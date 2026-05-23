interface ChatMessagesProps {
  messages: { id: number; sender: string; text: string; isUser: boolean }[];
}

export default function ChatMessages({ messages }: ChatMessagesProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
      {messages.map((msg) => (
        <div key={msg.id} className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}>
          <div
            className={`px-4 py-2 rounded-lg shadow ${
              msg.isUser ? "bg-[#E7FF6E] text-black" : "bg-gray-100"
            } max-w-full sm:max-w-xs md:max-w-md lg:max-w-lg`}
          >
            {msg.text}
          </div>
        </div>
      ))}
    </div>
  );
}
