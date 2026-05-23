import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

/**
 * Sample stacked bar data for 8 months.
 * Each bar is composed of 5 categories:
 *  - Lower Body Exercises
 *  - Upper Body Exercises
 *  - Core Strengthening
 *  - Balance Exercises
 *  - Flexibility & Mobility
 */
const chartData = [
  { month: "Apr", lowerBody: 15, upperBody: 8, core: 10, balance: 6, flex: 12 },
  { month: "May", lowerBody: 20, upperBody: 10, core: 12, balance: 9, flex: 14 },
  { month: "Jun", lowerBody: 25, upperBody: 15, core: 15, balance: 10, flex: 10 },
  { month: "Jul", lowerBody: 18, upperBody: 12, core: 10, balance: 8, flex: 15 },
  { month: "Aug", lowerBody: 22, upperBody: 18, core: 14, balance: 12, flex: 10 },
  { month: "Sep", lowerBody: 28, upperBody: 20, core: 18, balance: 15, flex: 8 },
  { month: "Oct", lowerBody: 24, upperBody: 16, core: 12, balance: 10, flex: 12 },
  { month: "Nov", lowerBody: 30, upperBody: 22, core: 16, balance: 15, flex: 14 },
]

export default function OverallAppointments() {
  return (
    <Card className="rounded-2xl shadow-lg w-full">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">OVERALL APPOINTMENTS</CardTitle>
      </CardHeader>

      <CardContent>
        {/* Responsive container for the chart */}
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} barCategoryGap="20%">
            {/* Optional grid lines (horizontal only) */}
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            {/* X-axis: month labels */}
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />

            {/* Y-axis */}
            <YAxis tick={{ fontSize: 12 }} />

            {/* Tooltip on hover */}
            <Tooltip />

            {/* 5 stacked segments (custom colors) */}
            <Bar dataKey="lowerBody" stackId="a" fill="#FFF200" />   {/* bright yellow */}
            <Bar dataKey="upperBody" stackId="a" fill="#FFE04D" />   {/* light gold */}
            <Bar dataKey="core"      stackId="a" fill="#FFCB66" />   {/* pale orange */}
            <Bar dataKey="balance"   stackId="a" fill="#FFA233" />   {/* deeper orange */}
            <Bar dataKey="flex"      stackId="a" fill="#FF8A00" />   {/* darkest orange */}
          </BarChart>
        </ResponsiveContainer>

        {/* Legend with custom color squares & labels */}
        <div className="mt-4 flex flex-col space-y-2 text-sm">
          <div className="flex items-center space-x-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-[#FFF200]" />
            <span>Lower Body Exercises</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-[#FFE04D]" />
            <span>Upper Body Exercises</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-[#FFCB66]" />
            <span>Core Strengthening</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-[#FFA233]" />
            <span>Balance Exercises</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-[#FF8A00]" />
            <span>Flexibility & Mobility</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
