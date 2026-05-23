import Header from "../Header"
import ExerciseChart from "./ExerciseChart"
import AssignedExercises from "./AssignedExercises"

export default function Exercise() {
  return (
    <div className="space-y-6">
      {/* Common Header */}
      <Header />

      {/* Exercise Chart Section */}
      <div className="p-4">
        <ExerciseChart />
      </div>

      {/* Assigned Exercises Section */}
      <div className="p-4">
        <AssignedExercises />
      </div>
    </div>
  )
}
