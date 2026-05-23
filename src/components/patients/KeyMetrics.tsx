import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", value: 5 },
  { name: "Feb", value: 6 },
  { name: "Mar", value: 8 },
  { name: "Apr", value: 9 },
  { name: "May", value: 12 },
];

// export default function KeyMetrics({ timeRange }: { timeRange: string }) {
export default function KeyMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { title: "Repetition Complete", value: "27/80" },
        { title: "Total Time", value: "2 Hrs : 00:00" },
        { title: "Avg. Session Length", value: "2 min, 24 sec" },
      ].map((metric, index) => (
        <Card key={index} className="shadow-md rounded-xl">
          <CardHeader>
            <CardTitle className="text-sm text-gray-600">{metric.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-lg font-bold">{metric.value}</p>
            <ResponsiveContainer width="100%" height={50}>
              <LineChart data={data}>
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#E7FF6E" strokeWidth={2} dot={true} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
