import { useState, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

interface ChatWindowProps {
  selectedChat: {
    id: number;
    name: string;
    avatar: string;
  } | null;
}

export default function ChatWindow({ selectedChat }: ChatWindowProps) {
  const [messages, setMessages] = useState([
    { id: 1, sender: "David Smith", text: "Please review my session notes.", isUser: false },
    { id: 2, sender: "User", text: "Hi David, how can I help you today?", isUser: true },
  ]);

  // ✅ Update messages when chat selection changes
  useEffect(() => {
    if (selectedChat) {
      setMessages([
        { id: 1, sender: selectedChat.name, text: "Please review my session notes.", isUser: false },
        { id: 2, sender: "User", text: `Hi ${selectedChat.name}, how can I help you today?`, isUser: true },
      ]);
    }
  }, [selectedChat]);

  const sendMessage = (message: string) => {
    setMessages([...messages, { id: messages.length + 1, sender: "User", text: message, isUser: true }]);
  };

  // ✅ Show an attractive message when no chat is selected
  if (!selectedChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-center h-full">
        <h2 className="text-2xl font-semibold text-black flex items-center space-x-2">
          Start a Conversation! <span className="text-3xl">💬</span>
        </h2>
        <p className="text-gray-600 mt-2">
          Connect with your therapist and get updates on your exercises, progress, and more!
        </p>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col h-full w-full">
      {/* Chat Header */}
      <ChatHeader selectedChat={selectedChat} />

      {/* Messages */}
      <ChatMessages messages={messages} />

      {/* Message Input */}
      <ChatInput sendMessage={sendMessage} />
    </div>
  );
}
