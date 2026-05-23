import Layout from "@/components/layout/Layout";
import SessionsComplete from "@/components/patients/SessionsComplete";
import KeyMetrics from "@/components/patients/KeyMetrics";
import AdherenceRate from "@/components/patients/AdherenceRate";
import TherapistFeedback from "@/components/patients/TherapistFeedback";
import { useState } from "react";

// Define the allowed time range types
type TimeRange = "Month" | "Year";

export default function Patients() {
  // Explicitly define useState with TimeRange type
  const [timeRange, setTimeRange] = useState<TimeRange>("Month");

  return (
    <Layout title="Patient Overview">
      <div className="p-6 space-y-6">
        {/* Sessions & Adherence - Properly Aligned */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Left Section: Sessions Complete & Key Metrics */}
          <div className="md:col-span-2 space-y-4">
            <SessionsComplete />
            <KeyMetrics />
          </div>

          {/* Right Section: Adherence Rate */}
          <div className="md:col-span-1 flex">
            <AdherenceRate timeRange={timeRange} setTimeRange={setTimeRange} />
          </div>
        </div>

        {/* Therapist Feedback Section */}
        <TherapistFeedback />
      </div>
    </Layout>
  );
}
