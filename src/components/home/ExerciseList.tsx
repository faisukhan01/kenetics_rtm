import { useState, useEffect } from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckSquare, Square } from "lucide-react";

const exercises = [
  {
    id: 1,
    name: "Heel-to-toe Walking",
    video: "/videos/exercise1.mp4",
    repetitions: "0/15 Repetition",
    completed: false,
    category: "Balance & Stability",
  },
  {
    id: 2,
    name: "Hamstring Stretches",
    video: "/videos/exercise2.mp4",
    repetitions: "15/15 Repetition",
    completed: true,
    category: "Flexibility & Mobility",
  },
  {
    id: 3,
    name: "Muscles Squat",
    video: "/videos/exercise3.mp4",
    repetitions: "15/15 Repetition",
    completed: true,
    category: "Strength Training",
  },
];

export default function ExerciseList({
  selectedFilter,
  setProgress,
}: {
  selectedFilter: string;
  setProgress: (progress: number) => void;
}) {
  const [completedExercises, setCompletedExercises] = useState<{ [key: number]: boolean }>({});
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Calculate and update progress dynamically
  useEffect(() => {
    const totalExercises = exercises.length;
    const completedCount = exercises.filter(
      (exercise) => completedExercises[exercise.id] ?? exercise.completed
    ).length;
    const progressPercentage = Math.round((completedCount / totalExercises) * 100);
    setProgress(progressPercentage);
  }, [completedExercises, setProgress]);

  // Filter Exercises Based on Selected Filter
  const filteredExercises =
    selectedFilter === "All"
      ? exercises
      : exercises.filter((exercise) => exercise.category === selectedFilter);

  // Toggle Completion Status
  const toggleCompletion = (id: number) => {
    setCompletedExercises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Open Popup for Exercise
  const handleStartExercise = (exercise: any) => {
    if (!exercise.completed) {
      setSelectedExercise(exercise);
      setIsPopupOpen(true);
    }
  };

  return (
    <div className="mt-6 space-y-4 px-4 md:px-6">
      {filteredExercises.map((exercise) => (
        <div
          key={exercise.id}
          className="flex flex-col md:flex-row items-center bg-white rounded-xl shadow p-4 border space-y-3 md:space-y-0 md:space-x-4"
        >
          {/* Checkbox */}
          <div className="flex-shrink-0">
            <button
              onClick={() => toggleCompletion(exercise.id)}
              className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all 
              ${completedExercises[exercise.id] ?? exercise.completed ? "bg-[#E7FF6E] border-black" : "border-gray-400"}`}
            >
              {completedExercises[exercise.id] ?? exercise.completed ? (
                <CheckSquare className="w-5 h-5 text-black" />
              ) : (
                <Square className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>

          {/* Video Section */}
          <div className="flex flex-col items-center">
            <div className="w-32 md:w-36 h-20 md:h-24 bg-gray-300 rounded-lg flex items-center justify-center overflow-hidden">
              <video className="w-full h-full object-cover rounded-lg" src={exercise.video} />
            </div>
            {/* Video Preview Button */}
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-[#E7FF6E] text-black px-3 py-1 rounded-md mt-2 shadow-md hover:bg-[#d5f144]">
                  🎥 Video Preview
                </Button>
              </DialogTrigger>
              <DialogContent className="w-full max-w-lg md:max-w-3xl bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold text-center">{exercise.name} - Video Preview</h2>
                <video controls className="w-full rounded-lg mt-4">
                  <source src={exercise.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </DialogContent>
            </Dialog>
          </div>

          {/* Exercise Details */}
          <div className="flex-1 flex flex-col md:flex-row justify-between items-center w-full md:w-auto">
            <p className="font-bold text-lg md:text-xl">{exercise.name}</p>
            <p className="text-md md:text-lg text-gray-600">{exercise.repetitions}</p>
          </div>

          {/* Start Button */}
          <Button
            className="bg-[#E7FF6E] text-black px-4 py-2 md:px-6 md:py-2 shadow-md rounded-lg text-sm md:text-lg hover:bg-[#DDFF30]"
            onClick={() => handleStartExercise(exercise)}
          >
            Start
          </Button>

          {/* Completion Status */}
          <p className="text-sm md:text-lg font-semibold text-gray-700">
            {completedExercises[exercise.id] ?? exercise.completed ? "Completed" : ""}
          </p>
        </div>
      ))}

      {/* Popup Screen for Live Video Recording */}
      <Dialog open={isPopupOpen} onOpenChange={setIsPopupOpen}>
        <DialogContent className="w-full max-w-md md:max-w-7xl bg-white p-6 md:p-8 rounded-xl shadow-lg overflow-y-auto max-h-[95vh]">
          {selectedExercise && (
            <>
              {/* Header */}
              <h2 className="text-lg md:text-2xl font-bold">Video Recording</h2>

              {/* View Options */}
              <div className="flex flex-col md:flex-row justify-between items-center w-full my-4">
                <div className="flex justify-center items-center space-x-6">
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="view" defaultChecked className="accent-[#E7FF6E]" />
                    <span>Front View</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="view" className="accent-[#E7FF6E]" />
                    <span>Side View</span>
                  </label>
                </div>

                {/* Video Preview Button */}
                <Button className="bg-[#E7FF6E] text-black px-4 py-2 flex items-center gap-2 shadow-md hover:bg-[#DDFF30]">
                  🎥 Video Preview
                </Button>
              </div>

              {/* Live Camera Stream */}
              <div className="w-full h-64 md:h-[400px] bg-gray-300 rounded-lg flex items-center justify-center overflow-hidden">
                <video autoPlay className="w-full h-full object-cover rounded-lg" />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-2 md:space-x-4 mt-4">
                <Button className="bg-[#E7FF6E] text-black px-4 py-2 md:px-6 md:py-2 shadow-md hover:bg-[#DDFF30]">Start Exercise</Button>
                <Button className="bg-[#E7FF6E] text-black px-4 py-2 md:px-6 md:py-2 shadow-md hover:bg-[#DDFF30]">Stop Exercise</Button>
                <Button className="bg-[#E7FF6E] text-black px-4 py-2 md:px-6 md:py-2 shadow-md hover:bg-[#DDFF30]">Pause Session</Button>
              </div>
              {/* Statistics Section - Always 3 Columns, Fully Responsive */}
              <div className="grid grid-cols-3 gap-4 my-6 text-center">
                <div className="p-4 border rounded-lg flex flex-col justify-center items-center">
                  <p className="text-xs sm:text-sm md:text-lg font-semibold">Score</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold">80/100</p>
                </div>
                <div className="p-4 border rounded-lg flex flex-col justify-center items-center">
                  <p className="text-xs sm:text-sm md:text-lg font-semibold">Rep Completed</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold">10/15</p>
                </div>
                <div className="p-4 border rounded-lg flex flex-col justify-center items-center">
                  <p className="text-xs sm:text-sm md:text-lg font-semibold">Active Feedback</p>
                  <p className="text-xs sm:text-sm md:text-base">Straighten your back</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
