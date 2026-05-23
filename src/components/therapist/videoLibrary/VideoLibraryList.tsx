// VideoLibraryList.tsx
import VideoLibraryItem from "./VideoLibraryItem"

interface VideoLibraryListProps {
  selectedFilter: string
}

export default function VideoLibraryList({ selectedFilter }: VideoLibraryListProps) {
  // Example data. Adjust categories to match your FilterSection badges.
  const allVideos = [
    {
      id: 1,
      name: "Plank",
      description: "Strengthens core muscles",
      category: "Strength Training",
    },
    {
      id: 2,
      name: "Jumping Jacks",
      description: "Full-body workout",
      category: "Endurance & Conditioning",
    },
    {
      id: 3,
      name: "Push-Ups",
      description: "Enhances upper body strength",
      category: "Strength Training",
    },
    {
      id: 4,
      name: "Squats",
      description: "Targets lower body muscles",
      category: "Strength Training",
    },
    {
      id: 5,
      name: "Sit-Ups",
      description: "Strengthens abdominal muscles",
      category: "Flexibility & Mobility",
    },
    {
      id: 6,
      name: "Lunges",
      description: "Improves leg strength",
      category: "Balance & Stability",
    },
    {
      id: 7,
      name: "Side Plank",
      description: "Focuses on oblique muscles",
      category: "Rehabilitation & Recovery",
    },
    {
      id: 8,
      name: "Burpees",
      description: "Combines strength & cardio",
      category: "Full-Body Program",
    },
  ]

  // Filter by selected category (unless "All")
  let filteredVideos = allVideos
  if (selectedFilter !== "All") {
    filteredVideos = allVideos.filter((video) => video.category === selectedFilter)
  }

  // Limit to 6 items
  const videosToShow = filteredVideos.slice(0, 6)

  return (
    // Changed to a 2-column grid on medium screens and above
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {videosToShow.map((video) => (
        <VideoLibraryItem
          key={video.id}
          name={video.name}
          description={video.description}
          category={video.category}
        />
      ))}
    </div>
  )
}
