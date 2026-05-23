import BalanceChart from "./BalanceChart";
import BalanceMetrics from "./BalanceMetrics";
import BalanceExercises from "./BalanceExercises";
import BalanceScore from "./BalanceScore";

export default function Balance() {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <h2 className="text-2xl font-semibold">Track Balance</h2>

      {/* First Section - Key Metrics */}
      <BalanceMetrics />

      {/* Second Section - Exercises & Current Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BalanceExercises />
        <BalanceScore />
      </div>

      {/* Third Section - Progress Chart */}
      <BalanceChart />
    </div>
  );
}
