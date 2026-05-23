import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Title from "@/components/home/Title";
import ProgressSection from "@/components/home/Progress";
import ExerciseOverview from "@/components/home/ExerciseOverview";
import FilterSection from "@/components/home/Filter";
import ExerciseList from "@/components/home/ExerciseList";
import UpcomingAppointments from "@/components/home/UpcomingAppointments"; 

export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [progress, setProgress] = useState(0); // Progress now updates dynamically

  return (
    <Layout title="Good Morning, Charles Babbage">
      <div className="mt-4 px-6">
        <Title />
        <ProgressSection progress={progress} /> {/* Top Progress Section */}
        <FilterSection onFilterChange={setSelectedFilter} />
        <ExerciseList selectedFilter={selectedFilter} setProgress={setProgress} />
        <ExerciseOverview progress={progress} /> 
        <UpcomingAppointments /> 
      </div>
    </Layout>
  );
}
