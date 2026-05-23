import { useState } from "react"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Plus, Search } from "lucide-react"

interface PatientsHeaderProps {
  searchTerm: string
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>
  genderFilter: string
  setGenderFilter: React.Dispatch<React.SetStateAction<string>>
}

export default function PatientsHeader({
  searchTerm,
  setSearchTerm,
  genderFilter,
  setGenderFilter,
}: PatientsHeaderProps) {
  // Search Bar
  const searchBar = (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
      <Input
        type="text"
        placeholder="Search a patient"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-9 pr-3 py-2 rounded-full text-sm"
      />
    </div>
  )

  // Gender Toggle
  const genderToggle = (
    <ToggleGroup
      type="single"
      value={genderFilter}
      onValueChange={setGenderFilter}
      className="inline-flex bg-white rounded-full border border-gray-200 text-sm"
    >
      <ToggleGroupItem
        value="all"
        className="
          px-4 py-1
          data-[state=on]:bg-[#E7FF6E]
          data-[state=on]:text-black
          rounded-full
        "
      >
        ALL
      </ToggleGroupItem>
      <ToggleGroupItem
        value="female"
        className="
          px-4 py-1
          data-[state=on]:bg-[#E7FF6E]
          data-[state=on]:text-black
          rounded-full
        "
      >
        Women
      </ToggleGroupItem>
      <ToggleGroupItem
        value="male"
        className="
          px-4 py-1
          data-[state=on]:bg-[#E7FF6E]
          data-[state=on]:text-black
          rounded-full
        "
      >
        Men
      </ToggleGroupItem>
    </ToggleGroup>
  )

  // Add Patient Button & Dialog
  const addPatientButton = (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="
            bg-[#E7FF6E] text-black
            hover:bg-black hover:text-[#E7FF6E]
            font-semibold
            flex items-center gap-2
            px-4 py-2
            rounded-full
            transition-colors
          "
        >
          <Plus className="w-4 h-4" />
          <span>Add Patient</span>
        </Button>
      </DialogTrigger>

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
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  className="accent-[#E7FF6E]"
                />
                <span>Male</span>
              </Label>
              <Label className="flex items-center space-x-1">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  className="accent-[#E7FF6E]"
                />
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
          <Button
            className="
              bg-[#E7FF6E] text-black
              hover:bg-black hover:text-[#E7FF6E]
              flex items-center gap-2
              px-6 py-2
              rounded-full
              transition-colors
            "
          >
            <Plus className="w-4 h-4" />
            Add Patient
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="space-y-3">

      {/* DESKTOP: 3 columns for search, filter, add button */}
      <div className="hidden md:grid grid-cols-3 items-center w-full gap-2">
        {/* Left: Search */}
        <div className="justify-self-start w-full">{searchBar}</div>

        {/* Center: Filter */}
        <div className="justify-self-center">{genderToggle}</div>

        {/* Right: Add Patient */}
        <div className="justify-self-end">{addPatientButton}</div>
      </div>

      {/* MOBILE: stacked layout */}
      <div className="flex flex-col md:hidden gap-2">
        {/* Row 1: Search + Filter */}
        <div className="flex items-center gap-2">
          {searchBar}
          {genderToggle}
        </div>

        {/* Row 2: Add Patient, aligned right */}
        <div className="flex justify-end">
          {addPatientButton}
        </div>
      </div>
    </div>
  )
}
