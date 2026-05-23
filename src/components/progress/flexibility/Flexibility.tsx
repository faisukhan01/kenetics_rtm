import FlexibilityChart from "./FlexibilityChart";
import FlexibilityMetrics from "./FlexibilityMetrics";
import FlexibilityExercises from "./FlexibilityExercises";
import FlexibilityScore from "./FlexibilityScore";

export default function Flexibility() {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <h2 className="text-2xl font-semibold">Track Flexibility</h2>

      {/* First Section - Key Metrics */}
      <FlexibilityMetrics />

      {/* Second Section - Exercises & Current Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FlexibilityExercises />
        <FlexibilityScore />
      </div>

      {/* Third Section - Progress Chart */}
      <FlexibilityChart />
    </div>
  );
}
