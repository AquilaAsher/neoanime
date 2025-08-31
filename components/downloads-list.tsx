"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Trash2, Calendar, HardDrive } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

interface DownloadItem {
  id: string
  download_url: string
  file_size_mb: number | null
  downloaded_at: string
  expires_at: string
  episode: {
    id: string
    episode_number: number
    title: string
    thumbnail_url: string | null
    anime: {
      id: string
      title: string
      poster_url: string | null
    }
  }
}

interface DownloadsListProps {
  downloads: DownloadItem[]
}

export function DownloadsList({ downloads: initialDownloads }: DownloadsListProps) {
  const [downloads, setDownloads] = useState(initialDownloads)
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set())
  const supabase = createClient()

  const handleDelete = async (downloadId: string) => {
    setDeletingIds((prev) => new Set(prev).add(downloadId))

    try {
      const { error } = await supabase.from("downloads").delete().eq("id", downloadId)

      if (error) throw error

      setDownloads((prev) => prev.filter((download) => download.id !== downloadId))
    } catch (error) {
      console.error("Error deleting download:", error)
    } finally {
      setDeletingIds((prev) => {
        const newSet = new Set(prev)
        newSet.delete(downloadId)
        return newSet
      })
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatFileSize = (sizeMB: number | null) => {
    if (!sizeMB) return "Unknown size"
    if (sizeMB < 1024) return `${sizeMB} MB`
    return `${(sizeMB / 1024).toFixed(1)} GB`
  }

  const isExpired = (expiresAt: string) => {
    return new Date(expiresAt) < new Date()
  }

  const getDaysUntilExpiry = (expiresAt: string) => {
    const now = new Date()
    const expiry = new Date(expiresAt)
    const diffTime = expiry.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="space-y-4">
      {downloads.map((download) => {
        const expired = isExpired(download.expires_at)
        const daysLeft = getDaysUntilExpiry(download.expires_at)
        const isDeleting = deletingIds.has(download.id)

        return (
          <Card key={download.id} className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex gap-4">
                {/* Thumbnail */}
                <div className="relative w-32 h-20 flex-shrink-0 rounded overflow-hidden">
                  <Image
                    src={
                      download.episode.thumbnail_url ||
                      download.episode.anime.poster_url ||
                      "/placeholder.svg?height=120&width=200" ||
                      "/placeholder.svg"
                    }
                    alt={`${download.episode.anime.title} Episode ${download.episode.episode_number}`}
                    fill
                    className="object-cover"
                  />
                  {expired && (
                    <div className="absolute inset-0 bg-red-900/80 flex items-center justify-center">
                      <span className="text-white text-xs font-medium">EXPIRED</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-white text-lg">{download.episode.anime.title}</h3>
                      <p className="text-slate-300">
                        Episode {download.episode.episode_number}: {download.episode.title}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {expired ? (
                        <Badge variant="destructive">Expired</Badge>
                      ) : daysLeft <= 3 ? (
                        <Badge variant="secondary" className="bg-yellow-900 text-yellow-300">
                          {daysLeft} days left
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="border-green-600 text-green-400">
                          {daysLeft} days left
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Downloaded {formatDate(download.downloaded_at)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <HardDrive className="w-4 h-4" />
                      <span>{formatFileSize(download.file_size_mb)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    {!expired ? (
                      <>
                        <Button asChild size="sm" className="bg-purple-600 hover:bg-purple-700">
                          <Link href={`/watch/${download.episode.id}`}>
                            <Play className="w-4 h-4 mr-2" />
                            Watch Offline
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                          onClick={() => window.open(download.download_url, "_blank")}
                        >
                          <Calendar className="w-4 h-4 mr-2" />
                          Download File
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-purple-600 text-purple-400 hover:bg-purple-900/20 bg-transparent"
                        onClick={() => {
                          // Re-download logic would go here
                          console.log("Re-download episode")
                        }}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Re-download
                      </Button>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(download.id)}
                      disabled={isDeleting}
                      className="border-red-600 text-red-400 hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      {isDeleting ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
