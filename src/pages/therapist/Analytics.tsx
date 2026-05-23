import Layout from "@/components/therapist/layout/Layout"
import AnalyticsMetrics from "@/components/therapist/analytics/AnalyticsMetrics"
import AdherenceAnalytics from "@/components/therapist/analytics/AdherenceAnalytics"
import OverallAppointments from "@/components/therapist/analytics/OverallAppointments"
import SessionAttendanceChart from "@/components/therapist/analytics/SessionAttendanceChart"

export default function Analytics() {
  return (
    <Layout title="Analytics">
      <div className="p-4 space-y-2">
        {/* Top row: 3 metrics */}
        <AnalyticsMetrics />

        {/*
          DESKTOP layout (md+ screens):
          Left column => Adherence + Session stacked
          Right column => OverallAppointments
        */}
        <div className="hidden md:flex gap-4 items-start">
          <div className="flex-1 flex flex-col gap-4">
            <AdherenceAnalytics />
            <SessionAttendanceChart />
          </div>
          <div className="w-[35%]">
            <OverallAppointments />
          </div>
        </div>

        {/*
          MOBILE layout (below md):
          Vertical stack => Adherence => Overall => Session
        */}
        <div className="flex flex-col gap-4 md:hidden">
          <AdherenceAnalytics />
          <OverallAppointments />
          <SessionAttendanceChart />
        </div>
      </div>
    </Layout>
  )
}
