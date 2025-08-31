import { AnimeGrid } from "@/components/anime-grid"
import { SearchBar } from "@/components/search-bar"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { anilistClient } from "@/lib/anilist/client"
import { convertAniListToLocalAnime } from "@/lib/anilist/utils"

async function getTrendingAnime() {
  try {
    const result = await anilistClient.getTrendingAnime(1, 8)
    return result.Page.media.map(convertAniListToLocalAnime)
  } catch (error) {
    console.error("Error fetching trending anime:", error)
    return []
  }
}

export default async function HomePage() {
  const featuredAnime = await getTrendingAnime()

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-900/80 to-slate-900/80 py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Welcome to <span className="text-purple-400">NeoAnime</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Stream and download your favorite anime series. Licensed content, high quality, no ads.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
              <Link href="/auth/sign-up">Start Watching Free</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
            >
              <Link href="/browse">Browse Catalog</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <SearchBar />
        </div>
      </section>

      {/* Featured Anime */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-8">Trending Now</h2>
          <AnimeGrid anime={featuredAnime} />
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="border-slate-600 text-white hover:bg-slate-800 bg-transparent">
              <Link href="/browse">View All Anime</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
