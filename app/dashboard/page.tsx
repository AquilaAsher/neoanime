import { createClient } from "@/lib/supabase/server"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { ContinueWatching } from "@/components/continue-watching"
import { FavoriteAnime } from "@/components/favorite-anime"
import { RecentDownloads } from "@/components/recent-downloads"
import { UserStats } from "@/components/user-stats"
import { ProfileCard } from "@/components/profile-card"
import { RecommendedAnime } from "@/components/recommended-anime"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Get continue watching (recent watch history)
  const { data: continueWatching } = await supabase
    .from("watch_history")
    .select(`
      *,
      episode:episode_id (
        id,
        episode_number,
        title,
        thumbnail_url,
        duration_minutes,
        anime:anime_id (
          id,
          title,
          poster_url,
          total_episodes
        )
      )
    `)
    .eq("user_id", user.id)
    .eq("completed", false)
    .order("last_watched", { ascending: false })
    .limit(6)

  // Get favorite anime
  const { data: favorites } = await supabase
    .from("favorites")
    .select(`
      *,
      anime:anime_id (
        id,
        title,
        poster_url,
        rating,
        status,
        total_episodes
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(8)

  // Get recent downloads
  const { data: recentDownloads } = await supabase
    .from("downloads")
    .select(`
      *,
      episode:episode_id (
        id,
        episode_number,
        title,
        anime:anime_id (
          id,
          title,
          poster_url
        )
      )
    `)
    .eq("user_id", user.id)
    .order("downloaded_at", { ascending: false })
    .limit(4)

  // Get viewing stats
  const { data: totalWatchHistory } = await supabase
    .from("watch_history")
    .select("id, completed")
    .eq("user_id", user.id)

  const { data: totalFavorites } = await supabase.from("favorites").select("id").eq("user_id", user.id)

  const { data: totalDownloads } = await supabase.from("downloads").select("id, file_size_mb").eq("user_id", user.id)

  const stats = {
    episodesWatched: totalWatchHistory?.filter((h) => h.completed).length || 0,
    totalWatchTime: totalWatchHistory?.length || 0,
    favoriteAnime: totalFavorites?.length || 0,
    downloads: totalDownloads?.length || 0,
    storageUsed: totalDownloads?.reduce((sum, d) => sum + (d.file_size_mb || 0), 0) || 0,
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-slate-900">
        <Navigation />

        <div className="container mx-auto px-6 py-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back, {profile?.username || user.email?.split("@")[0]}!
            </h1>
            <p className="text-slate-400">Ready to continue your anime journey?</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Continue Watching */}
              <ContinueWatching episodes={continueWatching || []} />

              {/* Favorite Anime */}
              <FavoriteAnime favorites={favorites || []} />

              {/* Recommended Anime */}
              <RecommendedAnime userId={user.id} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Card */}
              <ProfileCard user={user} profile={profile} />

              {/* User Stats */}
              <UserStats stats={stats} />

              {/* Recent Downloads */}
              <RecentDownloads downloads={recentDownloads || []} />
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
