export default function ExerciseOverview({ progress }: { progress: number }) {
  // Determine feedback message based on progress
  const getFeedbackMessage = () => {
    if (progress === 100) return "Amazing work! You've completed all exercises!";
    if (progress >= 75) return "Great job! Almost there!";
    if (progress >= 50) return "Keep up the great work! You're making excellent progress.";
    if (progress >= 25) return "You're doing well! Keep going!";
    return "Let's get started! Complete some exercises to make progress.";
  };

  return (
    <div className="mt-6 px-6">
      <h3 className="text-xl font-medium text-gray-800">Exercise Overview</h3>
      <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden mt-2">
        <div
          className="absolute top-0 left-0 h-full bg-[#E7FF6E] rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-end mt-2">
        <p className="text-sm font-medium text-gray-700">{progress}% Completed</p>
      </div>
      <p className="mt-3 text-center text-gray-700 font-medium">{getFeedbackMessage()}</p>
    </div>
  );
}
