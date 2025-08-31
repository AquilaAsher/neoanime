import { createClient } from "@/lib/supabase/server"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { DownloadsList } from "@/components/downloads-list"
import { Button } from "@/components/ui/button"
import { Download, HardDrive } from "lucide-react"
import { redirect } from "next/navigation"

export default async function DownloadsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get user's downloads with episode and anime info
  const { data: downloads } = await supabase
    .from("downloads")
    .select(`
      *,
      episode:episode_id (
        id,
        episode_number,
        title,
        thumbnail_url,
        anime:anime_id (
          id,
          title,
          poster_url
        )
      )
    `)
    .eq("user_id", user.id)
    .order("downloaded_at", { ascending: false })

  // Calculate total storage used
  const totalSizeMB = downloads?.reduce((sum, download) => sum + (download.file_size_mb || 0), 0) || 0
  const totalSizeGB = (totalSizeMB / 1024).toFixed(2)

  return (
    <AuthGuard>
      <div className="min-h-screen bg-slate-900">
        <Navigation />

        <div className="container mx-auto px-6 py-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl font-bold text-white flex items-center gap-3">
                <Download className="w-8 h-8 text-purple-400" />
                My Downloads
              </h1>
              <div className="flex items-center gap-2 text-slate-300">
                <HardDrive className="w-5 h-5" />
                <span>{totalSizeGB} GB used</span>
              </div>
            </div>
            <p className="text-slate-400">
              Manage your downloaded episodes for offline viewing. Downloads expire after 30 days.
            </p>
          </div>

          {downloads && downloads.length > 0 ? (
            <DownloadsList downloads={downloads} />
          ) : (
            <div className="text-center py-16">
              <Download className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No downloads yet</h3>
              <p className="text-slate-400 mb-6">Start downloading episodes to watch them offline</p>
              <Button asChild className="bg-purple-600 hover:bg-purple-700">
                <a href="/browse">Browse Anime</a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </AuthGuard>
  )
}
