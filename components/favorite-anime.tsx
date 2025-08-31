import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface FavoriteAnimeItem {
  id: string
  created_at: string
  anime: {
    id: string
    title: string
    poster_url: string | null
    rating: number | null
    status: string | null
    total_episodes: number | null
  }
}

interface FavoriteAnimeProps {
  favorites: FavoriteAnimeItem[]
}

export function FavoriteAnime({ favorites }: FavoriteAnimeProps) {
  if (favorites.length === 0) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-400" />
            Favorite Anime
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Heart className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-4">No favorite anime yet</p>
            <Button asChild className="bg-purple-600 hover:bg-purple-700">
              <Link href="/browse">Discover Anime</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-400" />
          Favorite Anime
        </CardTitle>
        <Button asChild variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <Link href="/favorites">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {favorites.map((item) => (
            <Link key={item.id} href={`/anime/${item.anime.id}`} className="group">
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-2">
                <Image
                  src={item.anime.poster_url || "/placeholder.svg?height=400&width=300"}
                  alt={item.anime.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2">
                  <Badge variant={item.anime.status === "completed" ? "default" : "secondary"} className="text-xs">
                    {item.anime.status}
                  </Badge>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-white text-sm mb-1 line-clamp-2 group-hover:text-purple-400 transition-colors">
                  {item.anime.title}
                </h4>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span>{item.anime.rating}</span>
                  </div>
                  <span>{item.anime.total_episodes} eps</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
