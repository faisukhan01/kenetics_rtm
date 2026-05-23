import Layout from "@/components/layout/Layout";
import ProgressNav from "@/components/progress/ProgressNav";
import { useState } from "react";

// ✅ Rename the component import
import Strength from "@/components/progress/trackStrength/TrackStrength"; 
import RangeOfMotion from "@/components/progress/rangeOfMotion/RangeOfMotion";
import Balance from "@/components/progress/balance/Balance";
import Flexibility from "@/components/progress/flexibility/Flexibility";

export default function Progress() {
  // ✅ Set default to match updated tab
  const [activeTab, setActiveTab] = useState("Strength");

  return (
    <Layout title="Progress Tracking">
      <div className="p-6 space-y-6">
        {/* Navigation Menu */}
        <ProgressNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Load Selected Page */}
        <div className="mt-6">
          {activeTab === "Strength" && <Strength />} {/* ✅ Updated check */}
          {activeTab === "Range of Motion" && <RangeOfMotion />}
          {activeTab === "Balance" && <Balance />}
          {activeTab === "Flexibility" && <Flexibility />}
        </div>
      </div>
    </Layout>
  );
}
