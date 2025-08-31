import type { AniListAnime } from "./client"

export function formatAnimeTitle(anime: AniListAnime): string {
  return anime.title.english || anime.title.romaji || anime.title.native
}

export function formatAnimeDescription(description: string | null): string {
  if (!description) return "No description available."

  // Remove HTML tags and clean up the description
  return description
    .replace(/<[^>]*>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim()
}

export function formatAnimeYear(startDate: AniListAnime["startDate"]): string {
  return startDate.year ? startDate.year.toString() : "TBA"
}

export function formatAnimeStatus(status: string): string {
  switch (status) {
    case "FINISHED":
      return "Completed"
    case "RELEASING":
      return "Airing"
    case "NOT_YET_RELEASED":
      return "Upcoming"
    case "CANCELLED":
      return "Cancelled"
    case "HIATUS":
      return "On Hiatus"
    default:
      return status
  }
}

export function getAnimeStudio(anime: AniListAnime): string {
  return anime.studios.nodes[0]?.name || "Unknown Studio"
}

export function convertAniListToLocalAnime(anilistAnime: AniListAnime) {
  return {
    id: anilistAnime.id,
    title: formatAnimeTitle(anilistAnime),
    description: formatAnimeDescription(anilistAnime.description),
    poster_url: anilistAnime.coverImage.large,
    banner_url: anilistAnime.bannerImage,
    genres: anilistAnime.genres,
    year: formatAnimeYear(anilistAnime.startDate),
    rating: anilistAnime.averageScore ? anilistAnime.averageScore / 10 : null,
    status: formatAnimeStatus(anilistAnime.status),
    episode_count: anilistAnime.episodes,
    duration: anilistAnime.duration,
    studio: getAnimeStudio(anilistAnime),
    trailer_url: anilistAnime.trailer ? `https://www.youtube.com/watch?v=${anilistAnime.trailer.id}` : null,
  }
}
