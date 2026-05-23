import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

// Sample data for the Exercise Chart (you can adjust the data as needed)
const data = [
  { week: "Week 1", sessions: 600 },
  { week: "Week 2", sessions: 680 },
  { week: "Week 3", sessions: 760 },
  { week: "Week 4", sessions: 700 },
  { week: "Week 5", sessions: 780 },
  { week: "Week 6", sessions: 820 },
  { week: "Week 7", sessions: 750 },
  { week: "Week 8", sessions: 810 },
  { week: "Week 9", sessions: 900 },
]

export default function ExerciseChart() {
  return (
    <Card className="rounded-2xl shadow-lg w-full">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Exercise Chart</CardTitle>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <defs>
              <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E7FF6E" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#E7FF6E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="sessions"
              stroke="#E7FF6E"
              strokeWidth={2}
              fill="url(#colorSessions)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
