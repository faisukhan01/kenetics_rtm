import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Check, X } from "lucide-react";

// Example data for demonstration
// Each "patientActivity" array is 31 booleans for daily activity in a month
const billingData = [
  {
    firstName: "Frank",
    lastName: "Decker",
    onboarding: "12/20/2023",
    setup: "12/20/2023",
    billingCycleStart: "12/20/2023",
    billingCycleEnd: "1/31/2024",
    patientActivity: Array.from({ length: 31 }, () => Math.random() > 0.5),
    sessionCompleted: 3,
    sessionNeeded: 13,
    daysLeft: 10,
    status: "Did not meet activity threshold",
  },
  // 4 additional rows:
  {
    firstName: "John",
    lastName: "Smith",
    onboarding: "01/02/2024",
    setup: "01/02/2024",
    billingCycleStart: "01/02/2024",
    billingCycleEnd: "02/10/2024",
    patientActivity: Array.from({ length: 31 }, () => Math.random() > 0.5),
    sessionCompleted: 5,
    sessionNeeded: 12,
    daysLeft: 15,
    status: "Did not meet activity threshold",
  },
  {
    firstName: "Emily",
    lastName: "Rose",
    onboarding: "01/05/2024",
    setup: "01/05/2024",
    billingCycleStart: "01/05/2024",
    billingCycleEnd: "02/14/2024",
    patientActivity: Array.from({ length: 31 }, () => Math.random() > 0.5),
    sessionCompleted: 4,
    sessionNeeded: 10,
    daysLeft: 12,
    status: "Did not meet activity threshold",
  },
  {
    firstName: "James",
    lastName: "Bond",
    onboarding: "01/10/2024",
    setup: "01/10/2024",
    billingCycleStart: "01/10/2024",
    billingCycleEnd: "02/20/2024",
    patientActivity: Array.from({ length: 31 }, () => Math.random() > 0.5),
    sessionCompleted: 2,
    sessionNeeded: 8,
    daysLeft: 20,
    status: "Did not meet activity threshold",
  },
  {
    firstName: "Sarah",
    lastName: "Connor",
    onboarding: "01/12/2024",
    setup: "01/12/2024",
    billingCycleStart: "01/12/2024",
    billingCycleEnd: "02/22/2024",
    patientActivity: Array.from({ length: 31 }, () => Math.random() > 0.5),
    sessionCompleted: 3,
    sessionNeeded: 10,
    daysLeft: 18,
    status: "Did not meet activity threshold",
  },
];

export default function OnboardingBillingTable() {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="w-full overflow-x-auto">
        <Table className="min-w-[900px] table-auto text-xs">
          <TableHeader>
            <TableRow className="bg-gray-100">
              <TableHead className="font-bold w-auto md:w-[80px]">First Name</TableHead>
              <TableHead className="font-bold w-auto md:w-[80px]">Last Name</TableHead>
              <TableHead className="font-bold w-auto md:w-[110px]">Onboarding</TableHead>
              <TableHead className="font-bold w-auto md:w-[110px]">Setup</TableHead>
              <TableHead className="font-bold w-auto md:w-[110px]">Billing Cycle Start</TableHead>
              <TableHead className="font-bold w-auto md:w-[110px]">Billing Cycle End</TableHead>
              <TableHead className="font-bold w-auto md:w-[150px]">Patient Activity</TableHead>
              <TableHead className="font-bold w-auto md:w-[120px]">Session Completed in Cycle</TableHead>
              <TableHead className="font-bold w-auto md:w-[120px]">Session Needed to Bill</TableHead>
              <TableHead className="font-bold w-auto md:w-[90px]">Days Left in Cycle</TableHead>
              <TableHead className="font-bold w-auto md:w-[150px]">Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {billingData.map((item, index) => (
              <TableRow key={index} className="border-b">
                <TableCell>{item.firstName}</TableCell>
                <TableCell>{item.lastName}</TableCell>
                <TableCell>{item.onboarding}</TableCell>
                <TableCell>{item.setup}</TableCell>
                <TableCell>{item.billingCycleStart}</TableCell>
                <TableCell>{item.billingCycleEnd}</TableCell>

                {/* Patient Activity: smaller circles with white tick/cross */}
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {item.patientActivity.map((active, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-full flex items-center justify-center ${active ? "bg-green-500" : "bg-red-500"} text-white`}
                      >
                        {active ? (
                          <Check className="w-2 h-2" title="Active day" />
                        ) : (
                          <X className="w-2 h-2" title="Inactive day" />
                        )}
                      </div>
                    ))}
                  </div>
                </TableCell>

                <TableCell>{item.sessionCompleted}</TableCell>
                <TableCell>{item.sessionNeeded}</TableCell>
                <TableCell>{item.daysLeft}</TableCell>
                <TableCell>{item.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
