import Header from "../Header"
import AdherenceTable from "./AdherenceTable"
import TrackingProgress from "./TrackingProgress"

export default function Adherence() {
  return (
    <div>
      <Header />
      <div className="p-4">
        <AdherenceTable />
      </div>
      <div className="p-4">
        <TrackingProgress />
      </div>
    </div>
  )
}
