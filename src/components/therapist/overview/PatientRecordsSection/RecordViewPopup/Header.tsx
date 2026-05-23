import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export default function Header() {
  return (
    <div className="p-4 flex flex-col md:flex-row gap-6 items-center md:items-start">
      {/* Left Side: Avatar and Patient Info */}
      <div className="flex flex-col items-center md:items-start">
        <Avatar className="w-24 h-24">
          {/* Replace this URL with the actual image URL if available */}
          <AvatarImage src="https://via.placeholder.com/150" alt="Patient Avatar" />
          <AvatarFallback>Y</AvatarFallback>
        </Avatar>
        <div className="mt-2 text-center md:text-left">
          <h3 className="text-lg font-bold text-gray-800">Ibrahim Yemeni</h3>
          <p className="text-sm text-gray-500">033-04324024048</p>
        </div>
      </div>

      {/* Right Side: Patient Overview Card */}
      <Card className="flex-1">
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {/* Gender */}
            <div>
              <h4 className="text-sm text-gray-500">Gender</h4>
              <p className="text-md font-semibold text-gray-800">Female</p>
            </div>
            {/* Age */}
            <div>
              <h4 className="text-sm text-gray-500">Age</h4>
              <p className="text-md font-semibold text-gray-800">24 y/o</p>
            </div>
            {/* Total Appointment */}
            <div>
              <h4 className="text-sm text-gray-500">Total Appointment</h4>
              <p className="text-md font-semibold text-gray-800">5</p>
            </div>
            {/* Date of Joining */}
            <div>
              <h4 className="text-sm text-gray-500">Date of Joining</h4>
              <p className="text-md font-semibold text-gray-800">03-04-2023</p>
            </div>
            {/* Main Issue */}
            <div className="col-span-2">
              <h4 className="text-sm text-gray-500">Main Issue</h4>
              <p className="text-md font-semibold text-gray-800">Upper Body Pain</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
