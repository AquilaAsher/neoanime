import { type NextRequest, NextResponse } from "next/server"
import { anilistClient } from "@/lib/anilist/client"
import { convertAniListToLocalAnime } from "@/lib/anilist/utils"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    if (!query) {
      return NextResponse.json({ error: "Search query is required" }, { status: 400 })
    }

    const result = await anilistClient.searchAnime(query, page, limit)

    const animeList = result.Page.media.map(convertAniListToLocalAnime)

    return NextResponse.json({
      anime: animeList,
      pagination: {
        currentPage: result.Page.pageInfo.currentPage,
        hasNextPage: result.Page.pageInfo.hasNextPage,
        lastPage: result.Page.pageInfo.lastPage,
      },
    })
  } catch (error) {
    console.error("Search anime error:", error)
    return NextResponse.json({ error: "Failed to search anime" }, { status: 500 })
  }
}
