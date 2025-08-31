import { type NextRequest, NextResponse } from "next/server"
import { anilistClient } from "@/lib/anilist/client"
import { convertAniListToLocalAnime } from "@/lib/anilist/utils"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid anime ID" }, { status: 400 })
    }

    const anilistAnime = await anilistClient.getAnimeById(id)
    const anime = convertAniListToLocalAnime(anilistAnime)

    return NextResponse.json({ anime })
  } catch (error) {
    console.error("Get anime by ID error:", error)
    return NextResponse.json({ error: "Failed to get anime details" }, { status: 500 })
  }
}
