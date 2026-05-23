import { Card, CardContent } from "@/components/ui/card";

const metrics = [
  {
    title: "Balance Score",
    value: "Score: 78%",
    description: "Steady progress",
  },
  {
    title: "Standing Time",
    value: "Current: 60 sec",
    description: "Target: 90 sec",
  },
  {
    title: "Completion",
    value: "Completed: 68%",
    description: "Keep it up!",
  },
];

export default function BalanceMetrics() {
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
