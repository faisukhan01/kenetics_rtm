import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function BillingHistory() {
  const billingData = [
    {
      date: "08/07/2021",
      details: "Paid subscription history",
      amount: "$500.00",
      invoiceLink: "#", // Change this to actual invoice link
    },
  ];

  return (
    <Card className="rounded-xl shadow-md">
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold">Billing History</h2>

        {/* Billing Table */}
        <div className="mt-4">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-100">
                <TableHead className="font-semibold text-left">DATE</TableHead>
                <TableHead className="font-semibold text-left">DETAILS</TableHead>
                <TableHead className="font-semibold text-left">AMOUNT</TableHead>
                <TableHead className="font-semibold text-left">DOWNLOAD</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {billingData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.details}</TableCell>
                  <TableCell>{item.amount}</TableCell>
                  <TableCell>
                    <a href={item.invoiceLink} className="text-blue-600 hover:underline">
                      Invoice 08 July, 2024
                    </a>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
