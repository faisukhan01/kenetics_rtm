import { useState } from "react"
import Layout from "@/components/therapist/layout/Layout"
import PatientsHeader from "@/components/therapist/patients/PatientsHeader"
import PatientsTable from "@/components/therapist/patients/PatientsTable"

const patientsData = [
  {
    patientId: "23936",
    name: "Alexander",
    gender: "Male",
    age: 24,
    total: 6,
    lastSession: "Today",
    adherenceRate: "Medium",
    assignedExercise: "Lower Body Exercise",
  },
  {
    patientId: "23647",
    name: "Maria Leo",
    gender: "Female",
    age: 34,
    total: 6,
    lastSession: "10 days ago",
    adherenceRate: "Medium",
    assignedExercise: "Lower Body Exercise",
  },
  {
    patientId: "3600",
    name: "James Brother",
    gender: "Male",
    age: 54,
    total: 8,
    lastSession: "2 days ago",
    adherenceRate: "Medium",
    assignedExercise: "Upper Body Exercise",
  },
  {
    patientId: "23041",
    name: "Ryan Alexander",
    gender: "Male",
    age: 29,
    total: 5,
    lastSession: "Yesterday",
    adherenceRate: "High",
    assignedExercise: "Lower Body Exercise",
  },
  {
    patientId: "23990",
    name: "Charles",
    gender: "Male",
    age: 40,
    total: 5,
    lastSession: "2 days ago",
    adherenceRate: "Low",
    assignedExercise: "Flexibility and Mobility",
  },
  {
    patientId: "24098",
    name: "Joe Bidden",
    gender: "Male",
    age: 32,
    total: 6,
    lastSession: "3 days ago",
    adherenceRate: "Low",
    assignedExercise: "Flexibility and Mobility",
  },
]

export default function Patients() {
  const [searchTerm, setSearchTerm] = useState("")
  const [genderFilter, setGenderFilter] = useState("all")

  // Filter patients based on search term and gender filter
  const filteredPatients = patientsData.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) || searchTerm === ""
    const matchesGender =
      genderFilter === "all" || patient.gender.toLowerCase() === genderFilter

    return matchesSearch && matchesGender
  })

  return (
    <Layout title="Patients">
      <div className="p-4 space-y-4">
        {/* Header Section (Search, Filter, Add Patient Popup) */}
        <PatientsHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          genderFilter={genderFilter}
          setGenderFilter={setGenderFilter}
        />

        {/* Patients Table Section */}
        <div>
          <PatientsTable patients={filteredPatients} />
        </div>
      </div>
    </Layout>
  )
}
