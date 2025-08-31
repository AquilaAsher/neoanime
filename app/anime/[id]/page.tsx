import { createClient } from "@/lib/supabase/server"
import { Navigation } from "@/components/navigation"
import { EpisodeList } from "@/components/episode-list"
import { FavoriteButton } from "@/components/favorite-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Calendar, Clock } from "lucide-react"
import { notFound } from "next/navigation"
import Image from "next/image"

interface AnimePageProps {
  params: Promise<{ id: string }>
}

export default async function AnimePage({ params }: AnimePageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Get anime details
  const { data: anime } = await supabase.from("anime").select("*").eq("id", id).single()

  if (!anime) {
    notFound()
  }

  // Get episodes
  const { data: episodes } = await supabase
    .from("episodes")
    .select("*")
    .eq("anime_id", id)
    .order("episode_number", { ascending: true })

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />

      <div className="relative">
        {/* Banner */}
        <div className="relative h-96 bg-gradient-to-t from-slate-900 to-transparent">
          <Image
            src={anime.banner_url || "/placeholder.svg?height=400&width=1200"}
            alt={anime.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 -mt-32 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Poster */}
            <div className="flex-shrink-0">
              <div className="relative w-64 h-96 rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={anime.poster_url || "/placeholder.svg?height=400&width=300"}
                  alt={anime.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div className="flex-1 text-white">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl font-bold mb-2">{anime.title}</h1>
                <FavoriteButton animeId={anime.id} />
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{anime.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <span>{anime.release_year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-5 h-5 text-slate-400" />
                  <span>{anime.total_episodes} episodes</span>
                </div>
                <Badge variant={anime.status === "completed" ? "default" : "secondary"}>{anime.status}</Badge>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {anime.genre?.map((genre: string) => (
                    <Badge key={genre} variant="outline" className="border-purple-500 text-purple-300">
                      {genre}
                    </Badge>
                  ))}
                </div>
              </div>

              <p className="text-slate-300 text-lg leading-relaxed mb-8">{anime.description}</p>

              <div className="flex gap-4">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                  Start Watching
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
                >
                  Add to Watchlist
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Episodes */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-white mb-8">Episodes</h2>
        <EpisodeList episodes={episodes || []} animeTitle={anime.title} />
      </div>
    </div>
  )
}
