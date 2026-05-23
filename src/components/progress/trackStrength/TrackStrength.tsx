import StrengthChart from "./StrengthChart";
import StrengthMetrics from "./StrengthMetrics";
import StrengthExercises from "./StrengthExercises";
import StrengthScore from "./StrengthScore";

export default function Strength() {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <h2 className="text-2xl font-semibold">Track Strength</h2> 

      {/* First Section - Key Metrics */}
      <StrengthMetrics />

      {/* Second Section - Exercises & Current Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StrengthExercises />
        <StrengthScore />
      </div>

      {/* Strength Progress Chart */}
      <StrengthChart />
    </div>
  );
}
