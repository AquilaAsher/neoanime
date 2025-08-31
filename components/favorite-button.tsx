"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface FavoriteButtonProps {
  animeId: string
}

export function FavoriteButton({ animeId }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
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
        // Check if anime is already favorited
        const { data } = await supabase
          .from("favorites")
          .select("id")
          .eq("user_id", user.id)
          .eq("anime_id", animeId)
          .single()

        setIsFavorite(!!data)
      }
    }

    getUser()
  }, [supabase, animeId])

  const toggleFavorite = async () => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    setIsLoading(true)

    try {
      if (isFavorite) {
        // Remove from favorites
        await supabase.from("favorites").delete().eq("user_id", user.id).eq("anime_id", animeId)

        setIsFavorite(false)
      } else {
        // Add to favorites
        await supabase.from("favorites").insert({
          user_id: user.id,
          anime_id: animeId,
        })

        setIsFavorite(true)
      }
    } catch (error) {
      console.error("Error toggling favorite:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleFavorite}
      disabled={isLoading}
      className={`border-slate-600 ${
        isFavorite ? "bg-red-600 border-red-600 text-white hover:bg-red-700" : "text-slate-300 hover:bg-slate-800"
      }`}
    >
      <Heart className={`w-4 h-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
      {isFavorite ? "Favorited" : "Add to Favorites"}
    </Button>
  )
}
