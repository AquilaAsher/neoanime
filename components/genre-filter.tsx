"use client"

import { Button } from "@/components/ui/button"
import { useRouter, useSearchParams } from "next/navigation"

const genres = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "Horror",
  "Mystery",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Historical",
  "School",
  "Mecha",
]

interface GenreFilterProps {
  selectedGenre?: string
}

export function GenreFilter({ selectedGenre }: GenreFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleGenreClick = (genre: string) => {
    const params = new URLSearchParams(searchParams)

    if (selectedGenre === genre) {
      params.delete("genre")
    } else {
      params.set("genre", genre)
    }

    router.push(`/browse?${params.toString()}`)
  }

  const clearGenre = () => {
    const params = new URLSearchParams(searchParams)
    params.delete("genre")
    router.push(`/browse?${params.toString()}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Filter by Genre</h3>
        {selectedGenre && (
          <Button variant="ghost" size="sm" onClick={clearGenre} className="text-slate-400 hover:text-white">
            Clear Filter
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {genres.map((genre) => (
          <Button
            key={genre}
            variant={selectedGenre === genre ? "default" : "outline"}
            size="sm"
            onClick={() => handleGenreClick(genre)}
            className={
              selectedGenre === genre
                ? "bg-purple-600 hover:bg-purple-700"
                : "border-slate-600 text-slate-300 hover:bg-slate-800"
            }
          >
            {genre}
          </Button>
        ))}
      </div>
    </div>
  )
}
