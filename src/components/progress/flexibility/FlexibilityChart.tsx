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

export default function FlexibilityChart() {
  const [selectedRange, setSelectedRange] = useState("12_month");
  const [visibleLines, setVisibleLines] = useState([
    "week1",
    "week2",
    "week3",
    "week4",
    "total",
  ]);

  const lineColors = {
    week1: "blue",
    week2: "red",
    week3: "green",
    week4: "purple",
    total: "#E7FF6E",
  };

  const lineLabels = {
    week1: "Exercise 1",
    week2: "Exercise 2",
    week3: "Exercise 3",
    week4: "Exercise 4",
    total: "Total",
  };

  const data = [
    { name: "Week 1", week1: 45, week2: 55, week3: 35, week4: 65 },
    { name: "Week 2", week1: 65, week2: 45, week3: 55, week4: 35 },
    { name: "Week 3", week1: 35, week2: 65, week3: 45, week4: 55 },
    { name: "Week 4", week1: 55, week2: 35, week3: 65, week4: 45 },
  ];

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
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <h3 className="text-lg font-semibold">Flexibility Progress</h3>
        <div className="flex space-x-2">
          <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E] font-semibold rounded-full">
            Filter
          </Button>
          <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E] font-semibold rounded-full">
            Export
          </Button>
        </div>
      </div>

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

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={dataWithTotal}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          {visibleLines.map((key) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={lineColors[key]}
              strokeWidth={2}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>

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
