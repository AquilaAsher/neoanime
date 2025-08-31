import { Badge } from "@/components/ui/badge"
import { Star, Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Anime } from "@/lib/types/anime"

interface AnimeCardProps {
  anime: Anime
}

export function AnimeCard({ anime }: AnimeCardProps) {
  return (
    <Link href={`/anime/${anime.id}`}>
      <div className="anime-card bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="relative aspect-[3/4]">
          <Image
            src={anime.poster_url || "/placeholder.svg?height=400&width=300"}
            alt={anime.title}
            fill
            className="object-cover"
          />
          <div className="absolute top-2 right-2">
            <Badge variant={anime.status === "Completed" ? "default" : "secondary"} className="text-xs">
              {anime.status}
            </Badge>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-white text-lg mb-2 line-clamp-2">{anime.title}</h3>

          <div className="flex items-center justify-between text-sm text-slate-400 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>{anime.rating ? anime.rating.toFixed(1) : "N/A"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{anime.year}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {anime.genres?.slice(0, 2).map((genre) => (
              <Badge key={genre} variant="outline" className="text-xs border-purple-500 text-purple-300">
                {genre}
              </Badge>
            ))}
            {anime.genres && anime.genres.length > 2 && (
              <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                +{anime.genres.length - 2}
              </Badge>
            )}
          </div>

          <p className="text-slate-400 text-sm line-clamp-2">{anime.description}</p>
        </div>
      </div>
    </Link>
  )
}
