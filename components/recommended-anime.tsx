import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimeGrid } from "./anime-grid"
import { Sparkles } from "lucide-react"

interface RecommendedAnimeProps {
  userId: string
}

export async function RecommendedAnime({ userId }: RecommendedAnimeProps) {
  try {
    // Get popular/trending anime from AniList as recommendations
    const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/anime/trending`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch recommendations")
    }

    const data = await response.json()
    const recommendedAnime = data.anime?.slice(0, 8) || []

    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            Trending Anime
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AnimeGrid anime={recommendedAnime} />
        </CardContent>
      </Card>
    )
  } catch (error) {
    console.error("Error fetching recommendations:", error)

    // Return empty state on error
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            Recommended for You
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-400">Unable to load recommendations at this time.</p>
        </CardContent>
      </Card>
    )
  }
}
