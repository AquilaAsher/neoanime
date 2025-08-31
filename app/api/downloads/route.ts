import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { episodeId } = await request.json()

    if (!episodeId) {
      return NextResponse.json({ error: "Episode ID is required" }, { status: 400 })
    }

    const supabase = await createClient()

    // Get current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get episode details
    const { data: episode, error: episodeError } = await supabase
      .from("episodes")
      .select("*")
      .eq("id", episodeId)
      .single()

    if (episodeError || !episode) {
      return NextResponse.json({ error: "Episode not found" }, { status: 404 })
    }

    // Check if already downloaded
    const { data: existingDownload } = await supabase
      .from("downloads")
      .select("id")
      .eq("user_id", user.id)
      .eq("episode_id", episodeId)
      .single()

    if (existingDownload) {
      return NextResponse.json({ error: "Episode already downloaded" }, { status: 409 })
    }

    // In a real implementation, you would:
    // 1. Generate a secure download URL
    // 2. Calculate file size
    // 3. Set up download tracking
    // For this demo, we'll simulate it

    const downloadUrl = episode.video_url // In reality, this would be a secure download link
    const fileSizeMB = Math.floor(Math.random() * 500) + 200 // Simulate file size between 200-700MB

    // Create download record
    const { data: download, error: downloadError } = await supabase
      .from("downloads")
      .insert({
        user_id: user.id,
        episode_id: episodeId,
        download_url: downloadUrl,
        file_size_mb: fileSizeMB,
        downloaded_at: new Date().toISOString(),
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
      })
      .select()
      .single()

    if (downloadError) {
      return NextResponse.json({ error: "Failed to create download record" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      download: {
        id: download.id,
        downloadUrl: download.download_url,
        fileSizeMB: download.file_size_mb,
        expiresAt: download.expires_at,
      },
    })
  } catch (error) {
    console.error("Download API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const downloadId = searchParams.get("id")

    if (!downloadId) {
      return NextResponse.json({ error: "Download ID is required" }, { status: 400 })
    }

    const supabase = await createClient()

    // Get current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Delete download (RLS will ensure user can only delete their own downloads)
    const { error: deleteError } = await supabase.from("downloads").delete().eq("id", downloadId).eq("user_id", user.id)

    if (deleteError) {
      return NextResponse.json({ error: "Failed to delete download" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete download API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
