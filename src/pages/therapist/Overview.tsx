import Layout from "@/components/therapist/layout/Layout"
import OverviewStatsHeader from "@/components/therapist/overview/OverviewStatsHeader"
import PatientRecordsSection from "@/components/therapist/overview/PatientRecordsSection"
import CalendarAppointmentsSection from "@/components/therapist/overview/CalendarAppointmentsSection"

export default function Overview() {
  return (
    <Layout title="Overview">
      {/* Top Stats + "Add Patient" dialog */}
      <OverviewStatsHeader />

      {/* Middle content: Calendar + Patient Records */}
      <div className="mt-6 flex flex-col md:flex-row gap-6">
        {/* Right side on desktop, top on mobile */}
        <div className="order-1 md:order-2 md:w-[25%] w-full">
          <CalendarAppointmentsSection />
        </div>

        {/* Left side on desktop, bottom on mobile */}
        <div className="order-2 md:order-1 md:w-[75%] w-full">
          <PatientRecordsSection />
        </div>
      </div>
    </Layout>
  )
}
