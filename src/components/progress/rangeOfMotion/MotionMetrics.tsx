import { Card, CardContent } from "@/components/ui/card";

const metrics = [
  {
    title: "Range of Motion Score",
    value: "Score: 85%",
    description: "Excellent progress",
  },
  {
    title: "Weight",
    value: "Current: 70kg",
    description: "Target: 68kg",
  },
  {
    title: "Completion",
    value: "Completed: 75%",
    description: "Almost there!",
  },
];

export default function MotionMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="p-4 border border-gray-300 shadow-md">
          <CardContent>
            <h3 className="font-semibold text-lg">{metric.title}</h3>
            <p className="text-gray-800 font-bold">{metric.value}</p>
            <p className="text-gray-600">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
