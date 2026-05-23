import { Checkbox } from "@/components/ui/checkbox";

const exercises = [
  { name: "Hamstring Stretch", duration: "5 mins", completed: true },
  { name: "Quadriceps Stretch", duration: "10 mins", completed: true },
  { name: "Shoulder Stretch", duration: "8 mins", completed: false },
];

export default function FlexibilityExercises() {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-2">Exercises</h3>
      <ul className="space-y-3">
        {exercises.map((exercise, index) => (
          <li key={index} className="flex items-center space-x-3">
            <Checkbox
              checked={exercise.completed}
              className="border-gray-400 data-[state=checked]:bg-[#E7FF6E] data-[state=checked]:border-[#E7FF6E]"
            />
            <span className="text-gray-800">{exercise.name} - {exercise.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
