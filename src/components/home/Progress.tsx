export default function ProgressSection({ progress }: { progress: number }) {
  return (
    <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-4 px-6 text-center md:text-left">
      {/* Title */}
      <h3 className="text-lg md:text-xl font-medium text-gray-800">Therapist-Assigned Exercises</h3>

      {/* Progress Bar Section */}
      <div className="mt-2 md:mt-0 w-full md:w-auto">
        <p className="text-sm md:text-base font-medium text-gray-700">Progress: {progress}%</p>
        <div className="relative w-full md:w-56 h-3 bg-gray-200 rounded-full overflow-hidden mt-1">
          <div
            className="absolute top-0 left-0 h-full bg-[#E7FF6E] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
