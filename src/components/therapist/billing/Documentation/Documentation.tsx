import DocumentationHeader from "@/components/therapist/billing/Documentation/DocumentationHeader"
import CreateRecord from "@/components/therapist/billing/Documentation/CreateRecord"
import DocumentationTable from "@/components/therapist/billing/Documentation/DocumentationTable"

export default function Documentation() {
  return (
    <div className="p-4 space-y-6">
      <DocumentationHeader />
      <CreateRecord />
      <DocumentationTable />
    </div>
  )
}
