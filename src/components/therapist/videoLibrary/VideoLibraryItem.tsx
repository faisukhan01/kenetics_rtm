import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import { X } from "lucide-react"

interface VideoLibraryItemProps {
  name: string
  description: string
  category: string
  thumbnail?: string // For future use: URL for thumbnail image
}

export default function VideoLibraryItem({
  name,
  description,
  category,
  thumbnail,
}: VideoLibraryItemProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-md flex items-center justify-between">
      {/* Left Side: Exercise details & Video Preview button */}
      <div className="space-y-1 w-[70%]">
        <h3 className="font-semibold text-lg text-gray-800">{name}</h3>
        <p className="text-sm text-gray-600">{description}</p>

        {/* Dialog for video preview */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              className="
                bg-[#E7FF6E] text-black
                hover:bg-black hover:text-[#E7FF6E]
                mt-2 rounded-full
              "
            >
              Video Preview
            </Button>
          </DialogTrigger>
          <DialogPortal>
            <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />
            <DialogContent
              className="
                fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                z-50 w-full max-w-[95vw] sm:max-w-md bg-white p-4
                rounded-xl shadow-lg
              "
            >
              <DialogHeader>
                <DialogTitle className="text-lg font-bold">Video Preview</DialogTitle>
              </DialogHeader>
              {/* Display the Assigned Exercise name above the video player placeholder */}
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700">Assigned Exercise: {name}</p>
              </div>
              {/* Video Preview Placeholder */}
              <div className="mt-4">
                <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded">
                  <span className="text-gray-500 text-sm">Video Player Placeholder</span>
                </div>
              </div>
              {/* Footer: Single Close button */}
              <div className="mt-4 flex justify-end">
                <DialogClose
                  className="
                    bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-black
                    px-4 py-2 rounded-full text-sm
                  "
                >
                  Close
                </DialogClose>
              </div>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      </div>

      {/* Right Side: Thumbnail Placeholder */}
      <div className="w-[100px] h-[70px] md:w-[150px] md:h-[100px] bg-gray-200 flex items-center justify-center ml-4 rounded-md">
        {thumbnail ? (
          <img src={thumbnail} alt={name} className="object-cover w-full h-full rounded-md" />
        ) : (
          <span className="text-xs text-gray-500">Thumbnail</span>
        )}
      </div>
    </div>
  )
}
