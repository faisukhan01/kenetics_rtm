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
        {/* Trigger Button */}
        <DialogTrigger asChild>
          <Button
            className="
              bg-[#E7FF6E]
              text-black
              hover:bg-black
              hover:text-[#E7FF6E]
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
          {/* Overlay (dark background) */}
          <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />

          {/* Centered Dialog */}
          <DialogContent
            className="
              fixed
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              z-50
              w-full
              max-w-[95vw]
              sm:max-w-4xl
              bg-white
              p-4
              rounded-xl
              shadow-lg
              max-h-[90vh]
              overflow-auto
            "
          >

            {/* Heading: "View Report" */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">View Report</h2>

            {/* Table with 5 rows total, black borders */}
            <table className="w-full border border-black text-sm table-auto">
              <tbody>
{/* Row 1 (Device Education and Data Transmission heading) */}
<tr className="border border-black">
  {/* Empty first column */}
  <td className="border border-black p-2" colSpan={5}></td>

  {/* Device Education and Onboarding section */}
  <td className="border border-black w-2/5 p-2 align-top font-bold" colSpan={2}>
    <div className="font-bold">
      Device Education and Onboarding
      <br />
      <span className="font-bold">CPT Code: 98975</span> {/* Keep CPT Code text normal */}
    </div>
  </td>

  {/* Data Transmission section */}
  <td className="border border-black w-2/5 p-2 align-top font-bold" colSpan={2}>
    <div className="font-bold">
      Data Transmission (First 30 days - MSK)
      <br />
      <span className="text-bold">CPT Code: 98977</span> {/* Keep CPT Code text normal */}
    </div>
  </td>
</tr>



                {/* Row 2 (Column Headers) */}
                <tr className="border border-black bg-gray-100">
                  <th className="border border-black p-2 font-bold">First Name</th>
                  <th className="border border-black p-2 font-bold">Last Name</th>
                  <th className="border border-black p-2 font-bold">Date of Birth</th>
                  <th className="border border-black p-2 font-bold">Institution Name</th>
                  <th className="border border-black p-2 font-bold">Clinic Name</th>
                  <th className="border border-black p-2 font-bold">Invitation Sent</th>
                  <th className="border border-black p-2 font-bold">Patient Set Up</th>
                  <th className="border border-black p-2 font-bold">Date Range</th>
                  <th className="border border-black p-2 font-bold">Patient Activity</th>
                </tr>

                {/* Row 3 (Patient Data) */}
                <tr className="border border-black">
                  <td className="border border-black p-2">Frank</td>
                  <td className="border border-black p-2">Decker</td>
                  <td className="border border-black p-2">01/01/2003</td>
                  <td className="border border-black p-2">Garth Institute</td>
                  <td className="border border-black p-2">Garth Melrose</td>
                  <td className="border border-black p-2">12/20/2023 at 8:35 PM</td>
                  <td className="border border-black p-2">12/20/2023 at 8:36 PM</td>
                  <td className="border border-black p-2">Not specified in the image</td>
                  <td className="border border-black p-2">Not specified in the image</td>
                </tr>
         

                {/* Row 5 (RTM Details Paragraph) */}
                <tr className="border border-black">
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2 align-top text-xs" colSpan={2}>
                    <strong>Remote Therapeutic Monitoring (RTM)</strong> complies with the
                    Physical Therapy Plan of Care, providing updates to therapists and
                    enhancing transparency in patient care. Frank Decker was onboarded
                    using the Rehab Boost Platform on 12/20/2023 at 8:35 PM, demonstrating
                    understanding and giving consent to use RTM. The platform facilitates
                    prompts for session and activity-based usage, ensuring continuity in
                    patient engagement. All data exchanged between Frank Decker and Rehab
                    Boost is processed for improved recovery outcomes, ensuring privacy
                    and security.
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Download Button below the table */}
            <div className="flex justify-center mt-4">
              <Button
                className="
                  bg-[#E7FF6E]
                  text-black
                  hover:bg-black
                  hover:text-[#E7FF6E]
                  rounded-full
                  px-6
                  py-2
                  font-semibold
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
