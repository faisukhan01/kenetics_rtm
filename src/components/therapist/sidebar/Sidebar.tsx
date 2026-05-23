import { NavLink } from "react-router-dom"
import {
  Home,
  BarChart,
  User,
  Calendar,
  CreditCard,
  MessageSquare,
  Video,
  Wallet,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"

interface SidebarProps {
  isCollapsed: boolean
  setIsCollapsed: (value: boolean) => void
}

export default function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  // UPDATED: all routes now have "/therapist/" prefix
  const menuItems = [
    { name: "Overview", icon: Home, route: "/therapist/overview" },
    { name: "Analytics", icon: BarChart, route: "/therapist/analytics" },
    { name: "Patients", icon: User, route: "/therapist/patients" },
    { name: "Schedule", icon: Calendar, route: "/therapist/schedule" },
    { name: "Subscription", icon: CreditCard, route: "/therapist/subscription" },
    { name: "Message", icon: MessageSquare, route: "/therapist/message" },
    { name: "Video Library", icon: Video, route: "/therapist/video-library" },
    { name: "Billing", icon: Wallet, route: "/therapist/billing" },
  ]

  // Detect Mobile View
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [isOpenMobile, setIsOpenMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth < 768
      setIsMobile(mobileView)

      if (!mobileView) {
        setIsOpenMobile(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const handleToggle = () => {
    if (isMobile) {
      setIsOpenMobile(!isOpenMobile)
    } else {
      setIsCollapsed(!isCollapsed)
    }
  }

  return (
    <>
      {/* Mobile Sidebar Toggle Button */}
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

      <div
        className={cn(
          "fixed left-0 top-0 h-screen bg-white shadow-lg flex flex-col transition-all duration-300 ease-in-out z-50",
          isMobile
            ? isOpenMobile
              ? "w-64 translate-x-0"
              : "-translate-x-full w-64"
            : isCollapsed
            ? "w-20"
            : "w-64"
        )}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-4 py-3 shrink-0">
          {(!isCollapsed || (isMobile && isOpenMobile)) && (
            <div className="flex items-center space-x-3">
              <img src="/src/assets/images/Sidebar Logo.png" alt="Logo" className="h-13 w-auto" />
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggle}
            className="p-3 bg-[#E7FF6E] text-black rounded-full shadow-md hover:shadow-lg transition-all"
          >
            {isMobile
              ? <ChevronLeft className="w-6 h-6" />
              : isCollapsed
              ? <ChevronRight className="w-6 h-6" />
              : <ChevronLeft className="w-6 h-6" />
            }
          </Button>
        </div>

        {/* Navigation (Scrollable) */}
        <nav className="flex-1 overflow-y-auto flex flex-col space-y-4 mt-4">
          {menuItems.map(({ name, icon: Icon, route }) => (
            <NavLink
              key={name}
              to={route}
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-3 rounded-lg transition font-medium",
                  isActive ? "bg-[#E7FF6E] text-black shadow-md" : "hover:bg-gray-200",
                  isCollapsed && !isMobile ? "justify-center" : ""
                )
              }
              onClick={() => isMobile && setIsOpenMobile(false)}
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

      {isMobile && isOpenMobile && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={() => setIsOpenMobile(false)}
        />
      )}
    </>
  )
}
