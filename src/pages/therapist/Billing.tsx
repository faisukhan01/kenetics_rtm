import { useState } from "react"
import Layout from "@/components/therapist/layout/Layout"
import BillingNav from "@/components/therapist/billing/BillingNav"

// Import your sub-pages
import OnboardingPatientUse from "@/components/therapist/billing/Onboarding Patinet Use/OnboardingPatientUse"
import ClinicianMonitoring from "@/components/therapist/billing/Clinician Monitoring/ClinicianMonitoring"
import Documentation from "@/components/therapist/billing/Documentation/Documentation"

export default function Billing() {
  // Track which tab is currently selected
  const [activeTab, setActiveTab] = useState("onboarding")

  return (
    <Layout title="Billing">
      <div className="p-4 space-y-6">
        {/* Navigation Tabs (pass activeTab + setActiveTab to control state) */}
        <BillingNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Conditionally render each sub-page based on activeTab */}
        {activeTab === "onboarding" && <OnboardingPatientUse />}
        {activeTab === "clinician" && <ClinicianMonitoring />}
        {activeTab === "documentation" && <Documentation />}
      </div>
    </Layout>
  )
}
