export interface Anime {
  id: number
  title: string
  description: string
  poster_url: string
  banner_url?: string | null
  genres: string[]
  year: string
  rating: number | null
  status: string
  episode_count: number | null
  duration: number | null
  studio: string
  trailer_url?: string | null
}

export interface AnimeSearchResult {
  anime: Anime[]
  pagination: {
    currentPage: number
    hasNextPage: boolean
    lastPage: number
  }
}
