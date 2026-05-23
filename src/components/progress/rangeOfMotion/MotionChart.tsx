import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Data for chart
const data = [
  { name: "Week 1", week1: 40, week2: 50, week3: 30, week4: 60 },
  { name: "Week 2", week1: 60, week2: 40, week3: 50, week4: 30 },
  { name: "Week 3", week1: 30, week2: 60, week3: 40, week4: 50 },
  { name: "Week 4", week1: 50, week2: 30, week3: 60, week4: 40 },
];

// Line color map
const lineColors: Record<string, string> = {
  week1: "blue",
  week2: "red",
  week3: "green",
  week4: "purple",
  total: "#E7FF6E",
};

// Labels map
const lineLabels: Record<string, string> = {
  week1: "Exercise 1",
  week2: "Exercise 2",
  week3: "Exercise 3",
  week4: "Exercise 4",
  total: "Total",
};

export default function MotionChart() {
  const [selectedRange, setSelectedRange] = useState("12_month");
  const [visibleLines, setVisibleLines] = useState<string[]>([
    "week1",
    "week2",
    "week3",
    "week4",
    "total",
  ]);

  // Add "total" field to each entry
  const dataWithTotal = data.map((entry) => ({
    ...entry,
    total: entry.week1 + entry.week2 + entry.week3 + entry.week4,
  }));

  const toggleLine = (key: string) => {
    setVisibleLines((prev) =>
      prev.includes(key)
        ? prev.filter((line) => line !== key)
        : [...prev, key]
    );
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <h3 className="text-lg font-semibold">Motion Progress</h3>
        <div className="flex space-x-2">
          <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E] font-semibold rounded-full">
            Filter
          </Button>
          <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E] font-semibold rounded-full">
            Export
          </Button>
        </div>
      </div>

      {/* Toggle Time Range */}
      <ToggleGroup
        type="single"
        value={selectedRange}
        onValueChange={setSelectedRange}
        className="mb-4"
      >
        <ToggleGroupItem
          value="12_month"
          className={`px-4 py-2 rounded-lg font-semibold ${
            selectedRange === "12_month"
              ? "bg-[#E7FF6E] text-black"
              : "bg-gray-100"
          }`}
        >
          12 month
        </ToggleGroupItem>
        <ToggleGroupItem
          value="30_days"
          className={`px-4 py-2 rounded-lg font-semibold ${
            selectedRange === "30_days"
              ? "bg-[#E7FF6E] text-black"
              : "bg-gray-100"
          }`}
        >
          30 days
        </ToggleGroupItem>
      </ToggleGroup>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={dataWithTotal}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          {visibleLines.includes("week1") && (
            <Line type="monotone" dataKey="week1" stroke={lineColors.week1} strokeWidth={2} />
          )}
          {visibleLines.includes("week2") && (
            <Line type="monotone" dataKey="week2" stroke={lineColors.week2} strokeWidth={2} />
          )}
          {visibleLines.includes("week3") && (
            <Line type="monotone" dataKey="week3" stroke={lineColors.week3} strokeWidth={2} />
          )}
          {visibleLines.includes("week4") && (
            <Line type="monotone" dataKey="week4" stroke={lineColors.week4} strokeWidth={2} />
          )}
          {visibleLines.includes("total") && (
            <Line type="monotone" dataKey="total" stroke={lineColors.total} strokeWidth={2} />
          )}
        </LineChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap justify-center mt-4 gap-3 text-sm">
        {Object.keys(lineLabels).map((key) => (
          <label
            key={key}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => toggleLine(key)}
          >
            <input
              type="checkbox"
              checked={visibleLines.includes(key)}
              onChange={() => toggleLine(key)}
              className="accent-[#E7FF6E]"
            />
            <span className="flex items-center space-x-1">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: lineColors[key] }}
              />
              <span>{lineLabels[key]}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
