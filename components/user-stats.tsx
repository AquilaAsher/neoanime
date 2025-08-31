import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, Heart, Download, HardDrive } from "lucide-react"

interface UserStatsProps {
  stats: {
    episodesWatched: number
    totalWatchTime: number
    favoriteAnime: number
    downloads: number
    storageUsed: number
  }
}

export function UserStats({ stats }: UserStatsProps) {
  const formatStorage = (sizeMB: number) => {
    if (sizeMB < 1024) return `${sizeMB} MB`
    return `${(sizeMB / 1024).toFixed(1)} GB`
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white text-lg">Your Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-600/20 rounded-lg mb-2 mx-auto">
              <Play className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.episodesWatched}</div>
            <div className="text-xs text-slate-400">Episodes Watched</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-red-600/20 rounded-lg mb-2 mx-auto">
              <Heart className="w-5 h-5 text-red-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.favoriteAnime}</div>
            <div className="text-xs text-slate-400">Favorites</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600/20 rounded-lg mb-2 mx-auto">
              <Download className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.downloads}</div>
            <div className="text-xs text-slate-400">Downloads</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-green-600/20 rounded-lg mb-2 mx-auto">
              <HardDrive className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white">{formatStorage(stats.storageUsed)}</div>
            <div className="text-xs text-slate-400">Storage Used</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
