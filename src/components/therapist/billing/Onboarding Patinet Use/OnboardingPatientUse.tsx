import OnboardingHeader from "@/components/therapist/billing/Onboarding Patinet Use/OnboardingHeader"
import ViewReport from "@/components/therapist/billing/Onboarding Patinet Use/ViewReport"
import OnboardingBillingTable from "@/components/therapist/billing/Onboarding Patinet Use/OnboardingBillingTable"

export default function OnboardingPatientUse() {
  return (
    <div className="p-4 space-y-6">
      {/* Header: RTM codes, date picker, patient dropdown */}
      <OnboardingHeader />

      {/* Right-Aligned "View Report" Button */}
      <ViewReport />

      {/* Onboarding Billing Table in a scrollable container */}
      <div className="overflow-x-auto">
        <OnboardingBillingTable />
      </div>
    </div>
  )
}
