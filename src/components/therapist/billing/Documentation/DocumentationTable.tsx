import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"

// Example data for demonstration
const documentationData = [
  {
    patientId: "#12345",
    startTime: "12/12/2022, 9:00 AM",
    stopTime: "12/12/2022, 10:45 AM",
    rtmActivity: "Initial Evaluation",
  },
  {
    patientId: "#12346",
    startTime: "12/12/2022, 10:00 AM",
    stopTime: "12/12/2022, 10:45 AM",
    rtmActivity: "Initial Evaluation",
  },
  {
    patientId: "#12347",
    startTime: "12/12/2022, 10:45 AM",
    stopTime: "12/12/2022, 11:45 AM",
    rtmActivity: "Initial Evaluation",
  },
  {
    patientId: "#12348",
    startTime: "12/12/2022, 1:00 PM",
    stopTime: "12/12/2022, 1:45 PM",
    rtmActivity: "Initial Evaluation",
  },
  {
    patientId: "#12349",
    startTime: "12/12/2022, 2:00 PM",
    stopTime: "12/12/2022, 2:45 PM",
    rtmActivity: "Initial Evaluation",
  },
]

export default function DocumentationTable() {
  return (
    <div className="w-full overflow-x-auto border border-gray-300 rounded-md">
      <Table className="table-auto w-full text-sm">
        <TableHeader>
          <TableRow className="bg-white">
            <TableHead className="font-semibold p-3 text-gray-800">Patient ID</TableHead>
            <TableHead className="font-semibold p-3 text-gray-800">Start Time</TableHead>
            <TableHead className="font-semibold p-3 text-gray-800">Stop Time</TableHead>
            <TableHead className="font-semibold p-3 text-gray-800">RTM Activity</TableHead>
            <TableHead className="font-semibold p-3 text-gray-800">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {documentationData.map((item, index) => (
            <TableRow key={index} className="border-t border-gray-300">
              <TableCell className="p-3">{item.patientId}</TableCell>
              <TableCell className="p-3">{item.startTime}</TableCell>
              <TableCell className="p-3">{item.stopTime}</TableCell>
              <TableCell className="p-3">{item.rtmActivity}</TableCell>
              <TableCell className="p-3">
                <span className="cursor-pointer hover:underline text-black font-medium">
                  Edit
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
