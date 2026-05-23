import ClinicianMonitoringHeader from "@/components/therapist/billing/Clinician Monitoring/ClinicianMonitoringHeader"
import ClinicianMonitoringTable from "@/components/therapist/billing/Clinician Monitoring/ClinicianMonitoringTable"
import ViewReport from "@/components/therapist/billing/Clinician Monitoring/ViewReport"

export default function ClinicianMonitoring() {
  return (
    <div className="p-4 space-y-6">
      {/* Clinician Monitoring Header */}
      <ClinicianMonitoringHeader />

      {/* View Report Button */}
      <ViewReport />

      {/* Clinician Monitoring Table */}
      <ClinicianMonitoringTable />
    </div>
  )
}
