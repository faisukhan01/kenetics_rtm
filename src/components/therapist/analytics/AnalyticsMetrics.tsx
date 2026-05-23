import { Card } from "@/components/ui/card"
import {
  ArrowUpRight,
  ArrowDownRight,
  Users,
  CalendarDays,
  AlertTriangle,
} from "lucide-react"

export default function AnalyticsMetrics() {
  return (
    // 1 col on small screens, 2 cols on md, 3 cols on lg and above
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

      {/* 1) Total Active Patients */}
      <Card className="p-4 flex items-center">
        <div className="flex items-center space-x-4">
          {/* Icon */}
          <div className="p-2 rounded-full bg-gray-100">
            <Users className="w-6 h-6 text-gray-600" />
          </div>
          {/* Number + Label */}
          <div>
            <div className="text-2xl font-bold">1200</div>
            <div className="text-sm text-gray-600">Total Active Patients</div>
          </div>
        </div>
        {/* Arrow Up (improvement) */}
        <div className="ml-auto flex items-center space-x-1 text-green-600">
          <ArrowUpRight className="w-4 h-4" />
          <span className="text-sm font-medium">+5%</span>
        </div>
      </Card>

      {/* 2) Avg. Adherence Rate */}
      <Card className="p-4 flex items-center">
        <div className="flex items-center space-x-4">
          {/* Icon */}
          <div className="p-2 rounded-full bg-gray-100">
            <CalendarDays className="w-6 h-6 text-gray-600" />
          </div>
          {/* Number + Label */}
          <div>
            <div className="text-2xl font-bold">50%</div>
            <div className="text-sm text-gray-600">Avg. Adherence Rate</div>
          </div>
        </div>
        {/* Arrow Up (improvement) */}
        <div className="ml-auto flex items-center space-x-1 text-green-600">
          <ArrowUpRight className="w-4 h-4" />
          <span className="text-sm font-medium">+2%</span>
        </div>
      </Card>

      {/* 3) Missed Sessions */}
      <Card className="p-4 flex items-center">
        <div className="flex items-center space-x-4">
          {/* Icon */}
          <div className="p-2 rounded-full bg-gray-100">
            <AlertTriangle className="w-6 h-6 text-gray-600" />
          </div>
          {/* Number + Label */}
          <div>
            <div className="text-2xl font-bold">20%</div>
            <div className="text-sm text-gray-600">Missed Sessions</div>
          </div>
        </div>
        {/* Arrow Down (decline) */}
        <div className="ml-auto flex items-center space-x-1 text-red-600">
          <ArrowDownRight className="w-4 h-4" />
          <span className="text-sm font-medium">-3%</span>
        </div>
      </Card>

    </div>
  )
}
