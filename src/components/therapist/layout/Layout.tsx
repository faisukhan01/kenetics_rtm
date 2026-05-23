import { useEffect, useState, ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Bell } from "lucide-react";               // ← Menu removed
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Sidebar from "@/components/therapist/sidebar/Sidebar";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  title: string;
  children: ReactNode;
}

export default function Layout({ title, children }: LayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [dateTime, setDateTime] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const formattedDate = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
      const formattedTime = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
      setDateTime(`${formattedDate}  ${formattedTime}`);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth < 1024;
      setIsMobile(mobileView);
      if (!mobileView) setIsSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Therapist “home” route
  const isHomePage = location.pathname === "/therapist/overview";

  return (
    <div className="flex min-h-screen bg-[#E7FF6E]">
      {/* Sidebar (Mobile & Desktop) */}
      <div
        className={`fixed top-0 left-0 h-screen z-50 transition-all duration-300 ease-in-out bg-white shadow-lg ${
          isMobile
            ? isSidebarOpen
              ? "w-64"
              : "w-0 overflow-hidden"
            : isCollapsed
            ? "w-20"
            : "w-64"
        }`}
      >
        <Sidebar
          isCollapsed={isMobile ? !isSidebarOpen : isCollapsed}
          setIsCollapsed={setIsCollapsed}
        />
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
          isMobile ? "ml-0 w-full" : isCollapsed ? "ml-20" : "ml-64"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 md:px-6 py-4 bg-[#E7FF6E]">
          {/* Left */}
          <div className="flex flex-col">
            {isHomePage ? (
              <>
                <h1 className="text-lg md:text-xl font-bold">
                  Welcome Back, <span className="font-extrabold">Therapist!</span>
                </h1>
                <p className="text-gray-700 text-sm md:text-base">
                  Ready to help your patients today?
                </p>
              </>
            ) : (
              <h1 className="text-lg md:text-xl font-bold">{title}</h1>
            )}
          </div>

          {/* Right */}
          <div className="flex flex-col items-end space-y-2">
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="relative cursor-pointer">
                <Bell className="w-6 h-6 md:w-8 md:h-8 text-gray-800" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full px-[6px] py-[1px]">
                  1
                </span>
              </div>
              <Avatar className="w-10 h-10 md:w-12 md:h-12 border-2 border-white shadow-md">
                <AvatarImage src="/profile.jpg" alt="Therapist" />
                <AvatarFallback className="text-lg md:text-xl">TH</AvatarFallback>
              </Avatar>
            </div>
            <span className="text-gray-800 font-medium text-xs md:text-sm">
              {dateTime}
            </span>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-4 md:p-6 bg-white rounded-tl-3xl rounded-tr-3xl shadow-lg overflow-auto w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
