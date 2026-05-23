import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, CalendarDays, Bell, X } from "lucide-react"

export default function OverviewStatsHeader() {
  return (
    <div className="w-full flex flex-wrap items-start justify-between gap-4 mb-6">
      {/* Left: Two Stat Cards */}
      <div className="flex flex-wrap sm:flex-nowrap gap-4">
        {/* Appointments Card */}
        <Card className="flex-1 min-w-[220px] sm:min-w-[200px]">
          <CardHeader className="flex items-center space-x-2 pb-1">
            <CalendarDays className="w-5 h-5 text-gray-500" />
            <CardTitle className="text-base font-semibold">Appointments</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">1,250</div>
            <div className="text-sm text-green-600">
              +4.86% <span className="text-gray-500">from last week</span>
            </div>
          </CardContent>
        </Card>

        {/* Notification Card */}
        <Card className="flex-1 min-w-[220px] sm:min-w-[200px]">
          <CardHeader className="flex items-center space-x-2 pb-1">
            <Bell className="w-5 h-5 text-gray-500" />
            <CardTitle className="text-base font-semibold">Notification Section</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">1,002</div>
            <div className="text-sm text-green-600">
              +2.4% <span className="text-gray-500">from last week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right: Add Patient Button */}
      <div className="w-full sm:w-auto sm:mt-0 mt-2 flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E] font-semibold flex items-center gap-2 px-4 py-2">
              <Plus className="w-4 h-4" />
              <span>Add Patient</span>
            </Button>
          </DialogTrigger>

          {/* Dialog Content - mobile-friendly */}
          <DialogContent
            className="
              rounded-xl
              max-h-[90vh] overflow-y-auto
              w-full max-w-[95vw] sm:max-w-lg
            "
          >

            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-800">
                Add New Patient
              </DialogTitle>
            </DialogHeader>

            {/* Form Fields */}
            <div className="grid gap-4 py-2">
              {/* First Name */}
              <div className="space-y-1">
                <Label htmlFor="firstName">Patient First Name:</Label>
                <Input id="firstName" placeholder="Enter first name" />
              </div>

              {/* Last Name */}
              <div className="space-y-1">
                <Label htmlFor="lastName">Patient Last Name:</Label>
                <Input id="lastName" placeholder="Enter last name" />
              </div>

              {/* Age */}
              <div className="space-y-1">
                <Label htmlFor="age">Patient Age:</Label>
                <Input id="age" type="number" placeholder="Enter age" />
              </div>

              {/* Gender */}
              <div className="space-y-1">
                <Label>Gender:</Label>
                <div className="flex items-center space-x-4">
                  <Label className="flex items-center space-x-1">
                    <input type="radio" name="gender" value="Male" className="accent-[#E7FF6E]" />
                    <span>Male</span>
                  </Label>
                  <Label className="flex items-center space-x-1">
                    <input type="radio" name="gender" value="Female" className="accent-[#E7FF6E]" />
                    <span>Female</span>
                  </Label>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <Label htmlFor="email">Patient Email:</Label>
                <Input id="email" type="email" placeholder="Enter email" />
              </div>
            </div>

            {/* Footer with 'Add Patient' Button */}
            <div className="flex justify-end mt-4">
              <Button className="bg-[#E7FF6E] text-black hover:bg-black hover:text-[#E7FF6E] flex items-center gap-2 px-6 py-2">
                <Plus className="w-4 h-4" />
                Add Patient
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
