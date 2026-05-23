import { Card, CardContent } from "@/components/ui/card";

const metrics = [
  {
    title: "Flexibility Score",
    value: "Score: 80%",
    description: "Good progress",
  },
  {
    title: "Stretching Time",
    value: "Current: 20 mins",
    description: "Target: 30 mins",
  },
  {
    title: "Completion",
    value: "Completed: 70%",
    description: "Almost there!",
  },
];

export default function FlexibilityMetrics() {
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
