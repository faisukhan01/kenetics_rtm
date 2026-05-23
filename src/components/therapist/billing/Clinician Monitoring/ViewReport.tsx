import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
} from "@/components/ui/dialog"

export default function ViewReport() {
  return (
    <div className="flex justify-end">
      <Dialog>
        <DialogTrigger asChild>
          <Button
            className="
              bg-[#E7FF6E]
              text-black
              hover:bg-black hover:text-[#E7FF6E]
              rounded-full
              px-6
              py-2
              font-semibold
            "
          >
            View Report
          </Button>
        </DialogTrigger>

        <DialogPortal>
          <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />
          <DialogContent
            className="
              fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
              z-50 w-full max-w-[95vw] sm:max-w-4xl
              bg-white p-4 rounded-xl shadow-lg
              overflow-x-auto
            "
          >
            <h2 className="text-xl font-bold text-gray-800 mb-4">View Report</h2>

            <table
              className="w-full table-auto border-collapse text-[12.7px]"
              style={{ border: "1px solid black" }}
            >
              <tbody>
                {/* Row 1: Group headings, bold */}
                <tr className="font-semibold">
                <td className="border border-black p-2" colSpan={5}></td>
                  <td
                    colSpan={3}
                    className="border border-black p-2 align-top"
                  >
                    <div className="leading-snug font-bold">
                      First 20 minutes of Remote Monitoring<br/>
                      1 Interactive Communication<br/>
                      <span className="text-xs">CPT Code: 98980</span>
                    </div>
                  </td>
                  <td
                    colSpan={3}
                    className="border border-black p-2 align-top"
                  >
                    <div className="leading-snug font-bold">
                      Subsequent 20 minutes of Remote Monitoring<br/>
                      <span className="text-xs">CPT Code: 98981</span>
                    </div>
                  </td>
                </tr>

                {/* Row 2: Column headers, bold */}
                <tr className="bg-gray-100 font-semibold">
                  <th className="border border-black p-2">First Name</th>
                  <th className="border border-black p-2">Last Name</th>
                  <th className="border border-black p-2">Date of Birth</th>
                  <th className="border border-black p-2">Institution Name</th>
                  <th className="border border-black p-2">Clinic Name</th>
                  <th className="border border-black p-2">Date / Time</th>
                  <th className="border border-black p-2">Mins &amp; Total Mins</th>
                  <th className="border border-black p-2">Data Gathered</th>
                  <th className="border border-black p-2">Date Range</th>
                  <th className="border border-black p-2">Mins &amp; Total Mins</th>
                  <th className="border border-black p-2">Data Gathered</th>
                </tr>

                {/* Row 3: Data row */}
                <tr>
                  <td className="border border-black p-2">Frank</td>
                  <td className="border border-black p-2">Decker</td>
                  <td className="border border-black p-2">01/01/2003</td>
                  <td className="border border-black p-2">Garth Institute</td>
                  <td className="border border-black p-2">Garth Melrose</td>
                  <td className="border border-black p-2">12/20/2023 at 8:35 PM</td>
                  <td className="border border-black p-2">
                    <div>36.0 mins Total</div>
                    <div>36.0 mins</div>
                  </td>
                  <td className="border border-black p-2">
                    Added “Double Leg Squat” 3 times a day
                  </td>
                  <td className="border border-black p-2">
                    <div>12/21/2023 (15:09)</div>
                    <div>12/21/2023 (15:13)</div>
                    <div>12/21/2023 (15:16)</div>
                  </td>
                  <td className="border border-black p-2">
                    <div>4.0 mins Total</div>
                    <div>4.0 mins</div>
                    <div>3.0 mins Total</div>
                    <div>3.0 mins</div>
                    <div>20.0 mins Total</div>
                    <div>20.0 mins</div>
                  </td>
                  <td className="border border-black p-2"></td>
                </tr>

                {/* Row 4: Interactive Communication */}
                <tr>
                <td className="border border-black p-2" colSpan={5}></td>
                  <td colSpan={3} className="border border-black p-2 text-gray-700">
                    1 Interactive Communication Y/N
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="flex justify-center mt-4">
              <Button
                className="
                  bg-[#E7FF6E]
                  text-black
                  hover:bg-black hover:text-[#E7FF6E]
                  rounded-full px-6 py-2 font-semibold
                "
              >
                Download
              </Button>
            </div>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
  )
}
