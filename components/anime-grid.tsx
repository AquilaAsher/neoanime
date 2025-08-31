import { AnimeCard } from "./anime-card"
import type { Anime } from "@/lib/types/anime"

interface AnimeGridProps {
  anime: Anime[]
}

export function AnimeGrid({ anime }: AnimeGridProps) {
  if (anime.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400 text-lg">No anime found</p>
      </div>
    )
  }

  return (
    <div className="anime-grid">
      {anime.map((item) => (
        <AnimeCard key={item.id} anime={item} />
      ))}
    </div>
  )
}
