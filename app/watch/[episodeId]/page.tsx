import { createClient } from "@/lib/supabase/server"
import { VideoPlayer } from "@/components/video-player"
import { EpisodeNavigation } from "@/components/episode-navigation"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

interface WatchPageProps {
  params: Promise<{ episodeId: string }>
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { episodeId } = await params
  const supabase = await createClient()

  // Get episode details with anime info
  const { data: episode } = await supabase
    .from("episodes")
    .select(`
      *,
      anime:anime_id (
        id,
        title,
        poster_url
      )
    `)
    .eq("id", episodeId)
    .single()

  if (!episode) {
    notFound()
  }

  // Get all episodes for this anime for navigation
  const { data: allEpisodes } = await supabase
    .from("episodes")
    .select("id, episode_number, title")
    .eq("anime_id", episode.anime_id)
    .order("episode_number", { ascending: true })

  const currentEpisodeIndex = allEpisodes?.findIndex((ep) => ep.id === episodeId) ?? 0
  const nextEpisode = allEpisodes?.[currentEpisodeIndex + 1]
  const previousEpisode = allEpisodes?.[currentEpisodeIndex - 1]

  return (
    <AuthGuard>
      <div className="min-h-screen bg-black">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent p-4">
          <div className="flex items-center justify-between">
            <Button asChild variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <Link href={`/anime/${episode.anime.id}`}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to {episode.anime.title}
              </Link>
            </Button>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative">
          <VideoPlayer
            src={episode.video_url}
            poster={episode.thumbnail_url || "/placeholder.svg?height=720&width=1280"}
            episodeId={episode.id}
            title={`${episode.anime.title} - Episode ${episode.episode_number}: ${episode.title}`}
          />
        </div>

        {/* Episode Info & Navigation */}
        <div className="container mx-auto px-6 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Episode Details */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">
                Episode {episode.episode_number}: {episode.title}
              </h1>
              <p className="text-slate-300 text-lg">{episode.anime.title}</p>
              {episode.description && <p className="text-slate-400 mt-4">{episode.description}</p>}
            </div>

            {/* Episode Navigation */}
            <EpisodeNavigation
              currentEpisode={episode}
              previousEpisode={previousEpisode}
              nextEpisode={nextEpisode}
              allEpisodes={allEpisodes || []}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
