import { useState } from "react"
import Layout from "@/components/therapist/layout/Layout"
import VideoLibraryHeader from "@/components/therapist/videoLibrary/VideoLibraryHeader"
import FilterSection from "@/components/therapist/videoLibrary/Filter"
import VideoLibraryList from "@/components/therapist/videoLibrary/VideoLibraryList"
import AssignPatientSection from "@/components/therapist/videoLibrary/AssignPatientSection"

export default function VideoLibrary() {
  const [selectedFilter, setSelectedFilter] = useState("All")

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter)
  }

  return (
    <Layout title="Video Library">
      <div className="p-4 space-y-6">
        {/* Header Section: "Exercise Library" + Search */}
        <VideoLibraryHeader />

        {/* Filter Badges Section */}
        <FilterSection onFilterChange={handleFilterChange} />

        {/* Main Content: 2-column layout */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Right Column on Desktop (30%), but first on Mobile */}
          <div className="order-1 md:order-2 md:w-[30%]">
            {/* Assign to Patient (no box/card around) */}
            <AssignPatientSection />
          </div>

          {/* Left Column on Desktop (70%), but second on Mobile */}
          <div className="order-2 md:order-1 md:w-[70%] space-y-4">
            <VideoLibraryList selectedFilter={selectedFilter} />
          </div>
        </div>
      </div>
    </Layout>
  )
}
