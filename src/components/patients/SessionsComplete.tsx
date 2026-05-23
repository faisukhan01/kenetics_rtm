import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", value: 5 },
  { name: "Feb", value: 6 },
  { name: "Mar", value: 8 },
  { name: "Apr", value: 9 },
  { name: "May", value: 12 },
];

// export default function SessionsComplete({ timeRange }: { timeRange: string }) {
export default function SessionsComplete() {
  return (
    <Card className="w-full shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle>Sessions Complete</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          <span className="font-bold text-lg">12 Sessions</span>
        </div>
        <p className="text-gray-500 text-sm">
          "Keep up the great work! You're building consistency."
        </p>
        {/* Graph */}
        <ResponsiveContainer width="100%" height={60}>
          <LineChart data={data}>
            <XAxis dataKey="name" hide />
            <YAxis hide />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#E7FF6E" strokeWidth={2} dot={true} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
