import { useState } from "react";
import { Paperclip, Mic, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
  sendMessage: (message: string) => void;
}

export default function ChatInput({ sendMessage }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    if (message.trim() !== "") {
      sendMessage(message);
      setMessage("");
    }
  };

  return (
    <div className="flex items-center p-3 border-t border-gray-300 bg-white w-full">
      {/* Attach Button */}
      <Button variant="ghost" className="flex-shrink-0 text-gray-600 hover:text-black">
        <Paperclip className="w-5 h-5" />
      </Button>

      {/* Input Field */}
      <Input
        type="text"
        placeholder="Write a Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="flex-1 mx-3 border border-gray-300 rounded-lg px-4 py-2 focus:ring-[#E7FF6E] transition-all"
      />

      {/* Voice Button */}
      <Button variant="ghost" className="flex-shrink-0 text-gray-600 hover:text-black">
        <Mic className="w-5 h-5" />
      </Button>

      {/* Send Button */}
      <Button
        onClick={handleSendMessage}
        className="ml-2 flex-shrink-0 bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E]"
      >
        <Send className="w-5 h-5" />
      </Button>
    </div>
  );
}
