"use client"

import { useState, useEffect } from "react"
import { AnimeGrid } from "@/components/anime-grid"
import { SearchBar } from "@/components/search-bar"
import { Navigation } from "@/components/navigation"
import { GenreFilter } from "@/components/genre-filter"
import { Button } from "@/components/ui/button"
import type { Anime } from "@/lib/types/anime"
import { useSearchParams } from "next/navigation"

export default function BrowsePage() {
  const [anime, setAnime] = useState<Anime[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [hasNextPage, setHasNextPage] = useState(false)
  const searchParams = useSearchParams()

  const search = searchParams.get("search") || ""
  const genre = searchParams.get("genre") || ""

  useEffect(() => {
    fetchAnime()
  }, [search, genre, currentPage])

  const fetchAnime = async () => {
    setLoading(true)
    try {
      let url = "/api/anime/trending"
      const params = new URLSearchParams()

      if (search) {
        url = "/api/anime/search"
        params.append("q", search)
      } else if (genre) {
        // For now, we'll filter trending by genre client-side
        // In a production app, you'd want a dedicated genre endpoint
      }

      params.append("page", currentPage.toString())
      params.append("limit", "20")

      const response = await fetch(`${url}?${params}`)
      const data = await response.json()

      let filteredAnime = data.anime || []

      // Client-side genre filtering for now
      if (genre && !search) {
        filteredAnime = filteredAnime.filter((item: Anime) =>
          item.genres.some((g) => g.toLowerCase() === genre.toLowerCase()),
        )
      }

      if (currentPage === 1) {
        setAnime(filteredAnime)
      } else {
        setAnime((prev) => [...prev, ...filteredAnime])
      }

      setHasNextPage(data.pagination?.hasNextPage || false)
    } catch (error) {
      console.error("Error fetching anime:", error)
      setAnime([])
    } finally {
      setLoading(false)
    }
  }

  const loadMore = () => {
    setCurrentPage((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Browse Anime</h1>
          <SearchBar initialValue={search} />
        </div>

        <div className="mb-8">
          <GenreFilter selectedGenre={genre} />
        </div>

        <div className="mb-4">
          <p className="text-slate-400">
            {anime.length} anime found
            {search && ` for "${search}"`}
            {genre && ` in ${genre}`}
          </p>
        </div>

        {loading && currentPage === 1 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">Loading anime...</p>
          </div>
        ) : (
          <>
            <AnimeGrid anime={anime} />

            {hasNextPage && (
              <div className="text-center mt-8">
                <Button
                  onClick={loadMore}
                  disabled={loading}
                  variant="outline"
                  className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
                >
                  {loading ? "Loading..." : "Load More"}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
