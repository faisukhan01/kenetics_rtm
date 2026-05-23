import Header from "../Header"
import RecommendationChart from "./RecommendationChart"
import FeedbackHistory from "./FeedbackHistory"

export default function Recommendations() {
  return (
    <div>
      <Header />
      <div className="p-4">
        <RecommendationChart />
      </div>
      <div className="p-4">
        <FeedbackHistory />
      </div>
    </div>
  )
}
