import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Play, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ContinueWatchingEpisode {
  id: string
  progress_seconds: number
  last_watched: string
  episode: {
    id: string
    episode_number: number
    title: string
    thumbnail_url: string | null
    duration_minutes: number | null
    anime: {
      id: string
      title: string
      poster_url: string | null
      total_episodes: number | null
    }
  }
}

interface ContinueWatchingProps {
  episodes: ContinueWatchingEpisode[]
}

export function ContinueWatching({ episodes }: ContinueWatchingProps) {
  if (episodes.length === 0) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Play className="w-5 h-5 text-purple-400" />
            Continue Watching
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Play className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-4">No episodes in progress</p>
            <Button asChild className="bg-purple-600 hover:bg-purple-700">
              <Link href="/browse">Start Watching</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const formatTimeAgo = (dateString: string) => {
    const now = new Date()
    const date = new Date(dateString)
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d ago`
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Play className="w-5 h-5 text-purple-400" />
          Continue Watching
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {episodes.map((item) => {
            const progressPercent = item.episode.duration_minutes
              ? (item.progress_seconds / (item.episode.duration_minutes * 60)) * 100
              : 0

            return (
              <div key={item.id} className="group cursor-pointer">
                <Link href={`/watch/${item.episode.id}`}>
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                    <Image
                      src={
                        item.episode.thumbnail_url ||
                        item.episode.anime.poster_url ||
                        "/placeholder.svg?height=180&width=320" ||
                        "/placeholder.svg"
                      }
                      alt={`${item.episode.anime.title} Episode ${item.episode.episode_number}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/30 transition-colors duration-300">
                        <Play className="w-5 h-5 text-white ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <Progress value={progressPercent} className="h-1" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-white text-sm mb-1 line-clamp-1">{item.episode.anime.title}</h4>
                    <p className="text-slate-400 text-xs mb-1">
                      Episode {item.episode.episode_number}: {item.episode.title}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />
                      <span>{formatTimeAgo(item.last_watched)}</span>
                    </div>
                  </div>
                </Link>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
