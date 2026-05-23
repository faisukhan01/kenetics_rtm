export default function FlexibilityScore() {
  const progress = 70;

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-2">
      Current Quality Score: <span className="font-bold">70°</span>
      </h3>
      <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className="absolute top-0 left-0 h-full bg-[#E7FF6E] transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-gray-600 mt-1">Progress: {progress}%</p>
    </div>
  );
}
