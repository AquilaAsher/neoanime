const ANILIST_API_URL = "https://graphql.anilist.co"

export interface AniListAnime {
  id: number
  title: {
    romaji: string
    english: string | null
    native: string
  }
  description: string | null
  coverImage: {
    large: string
    medium: string
  }
  bannerImage: string | null
  genres: string[]
  averageScore: number | null
  episodes: number | null
  duration: number | null
  status: string
  startDate: {
    year: number | null
    month: number | null
    day: number | null
  }
  studios: {
    nodes: Array<{
      name: string
    }>
  }
  trailer: {
    id: string
    site: string
  } | null
}

export interface AniListSearchResult {
  Page: {
    media: AniListAnime[]
    pageInfo: {
      hasNextPage: boolean
      currentPage: number
      lastPage: number
    }
  }
}

class AniListClient {
  private async makeRequest<T>(query: string, variables: Record<string, any> = {}): Promise<T> {
    const response = await fetch(ANILIST_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    })

    if (!response.ok) {
      throw new Error(`AniList API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.errors) {
      throw new Error(`AniList GraphQL error: ${data.errors[0].message}`)
    }

    return data.data
  }

  async searchAnime(search: string, page = 1, perPage = 20): Promise<AniListSearchResult> {
    const query = `
      query ($search: String, $page: Int, $perPage: Int) {
        Page(page: $page, perPage: $perPage) {
          pageInfo {
            hasNextPage
            currentPage
            lastPage
          }
          media(search: $search, type: ANIME, sort: POPULARITY_DESC) {
            id
            title {
              romaji
              english
              native
            }
            description
            coverImage {
              large
              medium
            }
            bannerImage
            genres
            averageScore
            episodes
            duration
            status
            startDate {
              year
              month
              day
            }
            studios {
              nodes {
                name
              }
            }
            trailer {
              id
              site
            }
          }
        }
      }
    `

    return this.makeRequest<AniListSearchResult>(query, { search, page, perPage })
  }

  async getAnimeById(id: number): Promise<AniListAnime> {
    const query = `
      query ($id: Int) {
        Media(id: $id, type: ANIME) {
          id
          title {
            romaji
            english
            native
          }
          description
          coverImage {
            large
            medium
          }
          bannerImage
          genres
          averageScore
          episodes
          duration
          status
          startDate {
            year
            month
            day
          }
          studios {
            nodes {
              name
            }
          }
          trailer {
            id
            site
          }
        }
      }
    `

    const result = await this.makeRequest<{ Media: AniListAnime }>(query, { id })
    return result.Media
  }

  async getTrendingAnime(page = 1, perPage = 20): Promise<AniListSearchResult> {
    const query = `
      query ($page: Int, $perPage: Int) {
        Page(page: $page, perPage: $perPage) {
          pageInfo {
            hasNextPage
            currentPage
            lastPage
          }
          media(type: ANIME, sort: TRENDING_DESC) {
            id
            title {
              romaji
              english
              native
            }
            description
            coverImage {
              large
              medium
            }
            bannerImage
            genres
            averageScore
            episodes
            duration
            status
            startDate {
              year
              month
              day
            }
            studios {
              nodes {
                name
              }
            }
            trailer {
              id
              site
            }
          }
        }
      }
    `

    return this.makeRequest<AniListSearchResult>(query, { page, perPage })
  }

  async getAnimeByGenre(genre: string, page = 1, perPage = 20): Promise<AniListSearchResult> {
    const query = `
      query ($genre: String, $page: Int, $perPage: Int) {
        Page(page: $page, perPage: $perPage) {
          pageInfo {
            hasNextPage
            currentPage
            lastPage
          }
          media(type: ANIME, genre: $genre, sort: POPULARITY_DESC) {
            id
            title {
              romaji
              english
              native
            }
            description
            coverImage {
              large
              medium
            }
            bannerImage
            genres
            averageScore
            episodes
            duration
            status
            startDate {
              year
              month
              day
            }
            studios {
              nodes {
                name
              }
            }
            trailer {
              id
              site
            }
          }
        }
      }
    `

    return this.makeRequest<AniListSearchResult>(query, { genre, page, perPage })
  }
}

export const anilistClient = new AniListClient()
