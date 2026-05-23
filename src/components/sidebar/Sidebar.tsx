import { NavLink } from "react-router-dom";
import {
  Home,
  User,
  CreditCard,
  BarChart2,
  MessageSquare,
  BarChart2 as ProgressIcon,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

export default function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  const menuItems = [
    { name: "Home", icon: Home, route: "/home" },
    { name: "Patient Overview", icon: User, route: "/patients" },
    { name: "Subscription", icon: CreditCard, route: "/subscription" },
    { name: "Progress Tracking", icon: ProgressIcon, route: "/progress" },
    { name: "Messages", icon: MessageSquare, route: "/messages" },
  ];

  // Detect Mobile View
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isOpenMobile, setIsOpenMobile] = useState(false); // Controls show/hide on mobile

  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth < 768;
      setIsMobile(mobileView);

      if (!mobileView) {
        // Desktop: revert to whatever isCollapsed says
        setIsOpenMobile(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Toggle button on mobile => Show/hide the full sidebar
  // Toggle button on desktop => Collapse/expand the sidebar
  const handleToggle = () => {
    if (isMobile) {
      setIsOpenMobile(!isOpenMobile);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <>
      {/* Centered toggle for mobile */}
      {isMobile && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleToggle}
          className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 bg-[#E7FF6E] text-black p-3 rounded-full shadow-md hover:shadow-lg transition-all"
        >
          {isOpenMobile
            ? <ChevronLeft className="w-6 h-6" />
            : <ChevronRight className="w-6 h-6" />
          }
        </Button>
      )}

      {/* Sidebar Container */}
      <div
        className={cn(
          "fixed left-0 top-0 h-screen bg-white shadow-lg flex flex-col transition-all duration-300 ease-in-out z-50",
          // Mobile logic
          isMobile
            ? isOpenMobile
              ? "w-64 translate-x-0"
              : "-translate-x-full w-64"
            : // Desktop logic
            isCollapsed
            ? "w-20"
            : "w-64"
        )}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-4 py-3">
          {/* Show logo/text only if NOT collapsed OR if on mobile (and open) */}
          {(!isCollapsed || (isMobile && isOpenMobile)) && (
            <div className="flex items-center space-x-3">
              <img src="/src/assets/images/Sidebar Logo.png" alt="Logo" className="h-12 w-auto" />
            </div>
          )}

          {/* Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggle}
            className="p-3 bg-[#E7FF6E] text-black rounded-full shadow-md hover:shadow-lg transition-all"
          >
            {isMobile
              ? /* On mobile, we only show a left arrow if it's open. Otherwise, the button is hidden. */
                <ChevronLeft className="w-6 h-6" />
              : /* On desktop, show left arrow if expanded, right arrow if collapsed. */
              isCollapsed
              ? <ChevronRight className="w-6 h-6" />
              : <ChevronLeft className="w-6 h-6" />
            }
          </Button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col space-y-4 mt-4">
          {menuItems.map(({ name, icon: Icon, route }) => (
            <NavLink
              key={name}
              to={route}
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-3 rounded-lg transition font-medium",
                  isActive ? "bg-[#E7FF6E] text-black shadow-md" : "hover:bg-gray-200",
                  // If collapsed on desktop, center icons. On mobile (expanded), show icons + text
                  isCollapsed && !isMobile ? "justify-center" : ""
                )
              }
              onClick={() => isMobile && setIsOpenMobile(false)} // Auto-close on mobile
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full shadow-md bg-gray-100">
                  <Icon className="w-6 h-6" />
                </div>
                {(!isCollapsed || (isMobile && isOpenMobile)) && (
                  <span className="text-lg font-semibold">{name}</span>
                )}
              </div>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Background Overlay - Click to Close on Mobile */}
      {isMobile && isOpenMobile && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={() => setIsOpenMobile(false)}
        ></div>
      )}
    </>
  );
}
