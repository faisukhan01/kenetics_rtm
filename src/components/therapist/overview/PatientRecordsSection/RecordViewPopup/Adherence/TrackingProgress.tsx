import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { ArrowUp, ArrowDown } from "lucide-react"

const statsData = [
  {
    label: "Strength",
    value: 150,
    change: "-75%",
    isPositive: false, // negative → red arrow
    bars: [20, 40, 60, 80],
  },
  {
    label: "Range of Motion",
    value: 120,
    change: "+80%",
    isPositive: true,
    bars: [15, 30, 45, 70],
  },
  {
    label: "Balance",
    value: 30,
    change: "+80%",
    isPositive: true,
    bars: [10, 25, 40, 55],
  },
  {
    label: "Flexibility",
    value: 73,
    change: "+70%",
    isPositive: true,
    bars: [15, 30, 45, 60],
  },
]

export default function TrackingProgress() {
  return (
    <div className="mb-4 px-2">
      {/* Section Heading */}
      <h2 className="text-lg font-bold text-gray-800 mb-2">Tracking Progress</h2>

      {/* Responsive Grid: 1 col on xs, 2 on sm, 4 on md+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
        {statsData.map((stat, idx) => (
          <Card key={idx} className="shadow-sm rounded-md p-2 flex flex-col justify-between min-h-[120px]">
            {/* Card Header: Stat Label */}
            <CardHeader className="pb-1">
              <CardTitle className="text-xs font-semibold text-gray-600">
                {stat.label}
              </CardTitle>
            </CardHeader>

            {/* Card Content: Always horizontal layout */}
            <CardContent className="flex flex-row items-center justify-between gap-2">
              {/* Text Section */}
              <div className="flex-1">
                <div className="text-xl font-bold text-gray-800">{stat.value}</div>
                <div className="flex items-center gap-1 text-[10px]">
                  {stat.isPositive ? (
                    <ArrowUp className="w-3 h-3 text-green-500" />
                  ) : (
                    <ArrowDown className="w-3 h-3 text-red-500" />
                  )}
                  <span className={stat.isPositive ? "text-green-500" : "text-red-500"}>
                    {stat.change}
                  </span>
                </div>
              </div>

              {/* Mini-Graph Section */}
              <div className="flex items-end gap-1">
                {stat.bars.map((height, i) => (
                  <div
                    key={i}
                    className="bg-[#E7FF6E] rounded-t"
                    style={{ width: "6px", height: `${height}px` }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
