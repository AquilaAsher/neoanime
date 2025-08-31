import { type NextRequest, NextResponse } from "next/server"
import { anilistClient } from "@/lib/anilist/client"
import { convertAniListToLocalAnime } from "@/lib/anilist/utils"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    const result = await anilistClient.getTrendingAnime(page, limit)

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
    console.error("Get trending anime error:", error)
    return NextResponse.json({ error: "Failed to get trending anime" }, { status: 500 })
  }
}
