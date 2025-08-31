import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface RecentDownload {
  id: string
  downloaded_at: string
  episode: {
    id: string
    episode_number: number
    title: string
    anime: {
      id: string
      title: string
      poster_url: string | null
    }
  }
}

interface RecentDownloadsProps {
  downloads: RecentDownload[]
}

export function RecentDownloads({ downloads }: RecentDownloadsProps) {
  if (downloads.length === 0) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Download className="w-5 h-5 text-blue-400" />
            Recent Downloads
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <Download className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-slate-400 text-sm">No downloads yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white flex items-center gap-2">
          <Download className="w-5 h-5 text-blue-400" />
          Recent Downloads
        </CardTitle>
        <Button asChild variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <Link href="/downloads">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {downloads.map((download) => (
            <div key={download.id} className="flex items-center gap-3">
              <div className="relative w-12 h-8 flex-shrink-0 rounded overflow-hidden">
                <Image
                  src={download.episode.anime.poster_url || "/placeholder.svg?height=60&width=80"}
                  alt={download.episode.anime.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{download.episode.anime.title}</p>
                <p className="text-slate-400 text-xs">Episode {download.episode.episode_number}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
