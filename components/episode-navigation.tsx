import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import Link from "next/link"

interface Episode {
  id: string
  episode_number: number
  title: string
}

interface EpisodeNavigationProps {
  currentEpisode: any
  previousEpisode?: Episode
  nextEpisode?: Episode
  allEpisodes: Episode[]
}

export function EpisodeNavigation({
  currentEpisode,
  previousEpisode,
  nextEpisode,
  allEpisodes,
}: EpisodeNavigationProps) {
  return (
    <div className="space-y-6">
      {/* Previous/Next Navigation */}
      <div className="flex justify-between items-center">
        <div>
          {previousEpisode ? (
            <Button asChild variant="outline" className="border-slate-600 text-white hover:bg-slate-800 bg-transparent">
              <Link href={`/watch/${previousEpisode.id}`}>
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous Episode
              </Link>
            </Button>
          ) : (
            <div />
          )}
        </div>

        <div>
          {nextEpisode ? (
            <Button asChild className="bg-purple-600 hover:bg-purple-700">
              <Link href={`/watch/${nextEpisode.id}`}>
                Next Episode
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* All Episodes List */}
      <div>
        <h3 className="text-xl font-semibold text-white mb-4">All Episodes</h3>
        <div className="grid gap-3 max-h-96 overflow-y-auto">
          {allEpisodes.map((episode) => (
            <Card
              key={episode.id}
              className={`bg-slate-800 border-slate-700 transition-colors ${
                episode.id === currentEpisode.id ? "ring-2 ring-purple-500" : "hover:bg-slate-700"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">
                      Episode {episode.episode_number}: {episode.title}
                    </h4>
                  </div>
                  <div className="flex items-center space-x-2">
                    {episode.id === currentEpisode.id ? (
                      <span className="text-purple-400 text-sm font-medium">Currently Watching</span>
                    ) : (
                      <Button asChild size="sm" variant="ghost" className="text-slate-300 hover:text-white">
                        <Link href={`/watch/${episode.id}`}>
                          <Play className="w-4 h-4 mr-1" />
                          Watch
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
