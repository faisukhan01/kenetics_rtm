import MotionChart from "./MotionChart";
import MotionMetrics from "./MotionMetrics";
import MotionExercises from "./MotionExercises";
import MotionScore from "./MotionScore";

export default function RangeOfMotion() {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <h2 className="text-2xl font-semibold">Track Range of Motion</h2>

      {/* First Section - Key Metrics */}
      <MotionMetrics />

      {/* Second Section - Exercises & Current Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MotionExercises />
        <MotionScore />
      </div>

      {/* Third Section - Progress Chart */}
      <MotionChart />
    </div>
  );
}
