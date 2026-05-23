import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function ClinicianMonitoringHeader() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedPatient, setSelectedPatient] = useState("all");

  return (
    <div className="space-y-4">
      {/* Title - Updated RTM */}
      <h2 className="text-xl font-semibold text-gray-800">RTM 98980 & 98981</h2>

      {/* Row: Start Date & Patient */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Start Date */}
        <div className="flex-1">
          <Label className="mb-1 text-sm font-medium text-gray-700">Start Date:</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-between text-gray-700">
                {selectedDate ? format(selectedDate, "MM/dd/yyyy") : "Select date"}
                <CalendarIcon className="w-4 h-4 ml-2" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="p-2 w-auto">
              <Calendar
                mode="single"
                selected={selectedDate ?? undefined}
                onSelect={setSelectedDate}
                className="border rounded-md"
                // disabled={(date) => date < new Date()} // If you want to disable past dates
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Patient Dropdown */}
        <div className="flex-1">
          <Label className="mb-1 text-sm font-medium text-gray-700">Patient:</Label>
          <Select value={selectedPatient} onValueChange={setSelectedPatient}>
            <SelectTrigger className="w-full text-gray-700">
              <SelectValue placeholder="All Patients" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Patients</SelectItem>
              <SelectItem value="patient1">John Doe</SelectItem>
              <SelectItem value="patient2">Jane Smith</SelectItem>
              <SelectItem value="patient3">David Johnson</SelectItem>
              {/* Add more as needed */}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
