import Header from "../Header"
import PastAppointments from "./PastAppointments"
import MessagesCard from "./MessagesCard"

export default function Profile() {
  return (
    <div className="space-y-0">
      {/* Shared header */}
      <Header />

      {/* Two-column layout without extra space */}
      <div className="flex flex-col md:flex-row items-stretch gap-0">
        {/* Left: PastAppointments - takes 75% on desktop */}
        <div className="w-full md:w-[70%]">
          <PastAppointments />
        </div>

        {/* Right: MessagesCard - takes 25% on desktop */}
        <div className="w-full md:w-[30%]">
          <MessagesCard />
        </div>
      </div>
    </div>
  )
}
