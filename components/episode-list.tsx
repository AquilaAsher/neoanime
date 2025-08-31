import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Clock } from "lucide-react"
import { DownloadButton } from "./download-button"
import Image from "next/image"
import Link from "next/link"

interface Episode {
  id: string
  episode_number: number
  title: string
  description: string | null
  duration_minutes: number | null
  video_url: string
  thumbnail_url: string | null
}

interface EpisodeListProps {
  episodes: Episode[]
  animeTitle: string
}

export function EpisodeList({ episodes, animeTitle }: EpisodeListProps) {
  if (episodes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-400">No episodes available yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {episodes.map((episode) => (
        <Card key={episode.id} className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="relative w-32 h-20 flex-shrink-0 rounded overflow-hidden">
                <Image
                  src={episode.thumbnail_url || "/placeholder.svg?height=120&width=200"}
                  alt={`${animeTitle} Episode ${episode.episode_number}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-white">
                      Episode {episode.episode_number}: {episode.title}
                    </h4>
                    {episode.duration_minutes && (
                      <div className="flex items-center gap-1 text-sm text-slate-400 mt-1">
                        <Clock className="w-4 h-4" />
                        <span>{episode.duration_minutes} min</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button asChild size="sm" className="bg-purple-600 hover:bg-purple-700">
                      <Link href={`/watch/${episode.id}`}>
                        <Play className="w-4 h-4 mr-1" />
                        Watch
                      </Link>
                    </Button>
                    <DownloadButton episodeId={episode.id} />
                  </div>
                </div>

                {episode.description && <p className="text-slate-400 text-sm line-clamp-2">{episode.description}</p>}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
