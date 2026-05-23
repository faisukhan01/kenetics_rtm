import { useState } from "react"
import Layout from "@/components/therapist/layout/Layout"
import ScheduledAppointmentsHeader from "@/components/therapist/schedule/ScheduledAppointmentsHeader"
import AppointmentsCard from "@/components/therapist/schedule/AppointmentsCard"

export default function Schedule() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortValue, setSortValue] = useState("name")
  const [filterValue, setFilterValue] = useState("all")
  const [timeRange, setTimeRange] = useState("week") // day, week, month

  return (
    <Layout title="Scheduled Appointment">
      <div className="p-4 space-y-4">

        {/* Header: Search, Sort, Filter, Add Button */}
        <ScheduledAppointmentsHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          sortValue={sortValue}
          setSortValue={setSortValue}
          filterValue={filterValue}
          setFilterValue={setFilterValue}
        />

        {/* The Card containing Day/Week/Month toggle & the 12-appointment table */}
        <AppointmentsCard
          searchTerm={searchTerm}
          sortValue={sortValue}
          filterValue={filterValue}
          timeRange={timeRange}
          setTimeRange={setTimeRange}
        />
      </div>
    </Layout>
  )
}
