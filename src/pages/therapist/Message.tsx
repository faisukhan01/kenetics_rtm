import { useState } from "react"
import Layout from "@/components/therapist/layout/Layout"
import MessagesSidebar from "@/components/therapist/message/MessagesSidebar"
import ChatWindow from "@/components/therapist/message/ChatWindow"
import { ChevronLeft } from "lucide-react"

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState<{
    id: number
    name: string
    avatar: string
  } | null>(null)

  return (
    <Layout title="Messages">
      <div className="h-[80vh]">
        {/* Desktop View: Sidebar + Chat Window */}
        <div className="hidden md:flex h-full">
          <div className="w-96 border-r border-gray-300">
            <MessagesSidebar setSelectedChat={setSelectedChat} />
          </div>
          <div className="flex-1">
            {selectedChat ? (
              <ChatWindow selectedChat={selectedChat} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                Select a chat to start messaging
              </div>
            )}
          </div>
        </div>

        {/* Mobile View: Either Sidebar or Chat Window */}
        <div className="flex flex-col md:hidden h-full">
          {selectedChat ? (
            <div className="h-full">
              {/* Header with Back Button */}
              <div className="flex items-center px-4 py-3 border-b border-gray-300 bg-white">
                <button
                  onClick={() => setSelectedChat(null)}
                  className="text-gray-600 hover:text-black"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <h2 className="ml-2 text-lg font-bold">Chat</h2>
              </div>
              <ChatWindow selectedChat={selectedChat} />
            </div>
          ) : (
            <MessagesSidebar setSelectedChat={setSelectedChat} />
          )}
        </div>
      </div>
    </Layout>
  )
}
