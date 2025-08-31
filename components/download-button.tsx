"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Download, Check, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface DownloadButtonProps {
  episodeId: string
  size?: "sm" | "default" | "lg"
  variant?: "default" | "outline" | "ghost"
  className?: string
}

export function DownloadButton({ episodeId, size = "sm", variant = "outline", className }: DownloadButtonProps) {
  const [isDownloaded, setIsDownloaded] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        // Check if episode is already downloaded
        const { data } = await supabase
          .from("downloads")
          .select("id")
          .eq("user_id", user.id)
          .eq("episode_id", episodeId)
          .single()

        setIsDownloaded(!!data)
      }
    }

    getUser()
  }, [supabase, episodeId])

  const handleDownload = async () => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    if (isDownloaded) {
      router.push("/downloads")
      return
    }

    setIsDownloading(true)

    try {
      // Call download API
      const response = await fetch("/api/downloads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ episodeId }),
      })

      if (!response.ok) {
        throw new Error("Download failed")
      }

      const result = await response.json()

      if (result.success) {
        setIsDownloaded(true)
        // Optionally show success message
      }
    } catch (error) {
      console.error("Download error:", error)
      // Optionally show error message
    } finally {
      setIsDownloading(false)
    }
  }

  if (isDownloaded) {
    return (
      <Button
        size={size}
        variant={variant}
        onClick={handleDownload}
        className={`border-green-600 text-green-400 hover:bg-green-900/20 ${className}`}
      >
        <Check className="w-4 h-4 mr-2" />
        Downloaded
      </Button>
    )
  }

  return (
    <Button
      size={size}
      variant={variant}
      onClick={handleDownload}
      disabled={isDownloading}
      className={`border-slate-600 text-slate-300 hover:bg-slate-700 ${className}`}
    >
      {isDownloading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
      {isDownloading ? "Downloading..." : "Download"}
    </Button>
  )
}
