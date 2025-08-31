import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimeGrid } from "./anime-grid"
import { Sparkles } from "lucide-react"

interface RecommendedAnimeProps {
  userId: string
}

export async function RecommendedAnime({ userId }: RecommendedAnimeProps) {
  const supabase = createClient()

  // Get user's favorite genres from their favorites and watch history
  const { data: userPreferences } = await supabase
    .from("favorites")
    .select(`
      anime:anime_id (
        genre
      )
    `)
    .eq("user_id", userId)

  // Extract genres from user preferences
  const preferredGenres = new Set<string>()
  userPreferences?.forEach((fav) => {
    fav.anime?.genre?.forEach((genre: string) => {
      preferredGenres.add(genre)
    })
  })

  // Get anime that match user's preferred genres but aren't in their favorites
  let query = supabase.from("anime").select("*").limit(8)

  if (preferredGenres.size > 0) {
    const genreArray = Array.from(preferredGenres)
    query = query.overlaps("genre", genreArray)
  }

  // Exclude anime user has already favorited
  const { data: userFavoriteIds } = await supabase.from("favorites").select("anime_id").eq("user_id", userId)

  const favoriteIds = userFavoriteIds?.map((fav) => fav.anime_id) || []

  if (favoriteIds.length > 0) {
    query = query.not("id", "in", `(${favoriteIds.join(",")})`)
  }

  const { data: recommendedAnime } = await query.order("rating", { ascending: false })

  // If no recommendations based on preferences, get popular anime
  if (!recommendedAnime || recommendedAnime.length === 0) {
    const { data: popularAnime } = await supabase
      .from("anime")
      .select("*")
      .not("id", "in", favoriteIds.length > 0 ? `(${favoriteIds.join(",")})` : "()")
      .order("rating", { ascending: false })
      .limit(8)

    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            Popular Anime
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AnimeGrid anime={popularAnime || []} />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          Recommended for You
        </CardTitle>
      </CardHeader>
      <CardContent>
        <AnimeGrid anime={recommendedAnime} />
      </CardContent>
    </Card>
  )
}
