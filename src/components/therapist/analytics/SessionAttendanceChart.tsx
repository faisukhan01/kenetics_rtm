import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

// Sample data (Weeks 1–9 with session counts)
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

export default function SessionAttendanceChart() {
  return (
    <Card className="rounded-2xl shadow-lg w-full">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Session Attendance Chart</CardTitle>
      </CardHeader>

      <CardContent>
        {/* Make the chart responsive to the card's width */}
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            {/* Optional subtle grid lines */}
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            {/* X-axis and Y-axis */}
            <XAxis dataKey="week" />
            <YAxis />

            {/* Tooltip on hover */}
            <Tooltip />

            {/* Gradient definition for the area fill */}
            <defs>
              <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E7FF6E" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#E7FF6E" stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* Area with a lime stroke and gradient fill */}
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
