import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts"

// Example data
const data = [
  { name: "Session Attendance", value: 25 },
  { name: "Not Completed", value: 40 },
  { name: "Completed", value: 35 },
]

// Example colors (adjust as needed)
const COLORS = ["#E7FF6E", "#C7C7C7", "#808080"]

export default function RecommendationChart() {
  return (
    <Card className="rounded-2xl shadow-lg w-full">
      <CardHeader>
        <CardTitle className="text-md font-bold">Recommendation Chart</CardTitle>
      </CardHeader>

      <CardContent>
        {/* Make chart responsive to the Card's width */}
        <div className="w-full" style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              {/* Define the donut shape (Pie with innerRadius) */}
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                fill="#E7FF6E"
                paddingAngle={3}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              {/* Optional: show a tooltip & a legend */}
              <Tooltip />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
