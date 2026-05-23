import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

type TimeRange = "Month" | "Year";

const adherenceData: Record<TimeRange, { name: string; value: number }[]> = {
  Month: [
    { name: "JAN", value: 60 },
    { name: "FEB", value: 80 },
    { name: "MAR", value: 70 },
    { name: "APR", value: 85 },
    { name: "MAY", value: 65 },
    { name: "JUN", value: 90 },
    { name: "JUL", value: 75 },
    { name: "AUG", value: 60 },
    { name: "SEP", value: 95 },
    { name: "OCT", value: 80 },
    { name: "NOV", value: 70 },
    { name: "DEC", value: 85 },
  ],
  Year: [
    { name: "2020", value: 50 },
    { name: "2021", value: 75 },
    { name: "2022", value: 60 },
    { name: "2023", value: 80 },
    { name: "2024", value: 95 },
  ],
};

interface AdherenceRateProps {
  timeRange: TimeRange;
  setTimeRange: (value: TimeRange) => void;
}

export default function AdherenceRate({ timeRange, setTimeRange }: AdherenceRateProps) {
  return (
    <Card className="w-full shadow-lg rounded-xl p-4 relative">
      {/* Title & Filter Button */}
      <CardHeader className="flex justify-between items-start">
        <CardTitle className="text-lg font-semibold">Adherence Rate</CardTitle>
        <Select onValueChange={(value) => setTimeRange(value as TimeRange)} defaultValue={timeRange}>
          <SelectTrigger className="w-28 border border-gray-300 shadow-sm">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Month">Month</SelectItem>
            <SelectItem value="Year">Year</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={adherenceData[timeRange] ?? []} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.2} />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} padding={{ left: 0, right: 0 }} />
            <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip cursor={{ fill: "transparent" }} />
            <Bar dataKey="value" fill="url(#colorUv)" radius={[5, 5, 0, 0]} />
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E7FF6E" stopOpacity={1} />
                <stop offset="100%" stopColor="#E7FF6E" stopOpacity={0.2} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
