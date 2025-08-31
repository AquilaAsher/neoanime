"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Edit, Save, X } from "lucide-react"
import { useState } from "react"
import type { User as SupabaseUser } from "@supabase/supabase-js"

interface Profile {
  id: string
  username: string | null
  avatar_url: string | null
  subscription_tier: string | null
  created_at: string
}

interface ProfileCardProps {
  user: SupabaseUser
  profile: Profile | null
}

export function ProfileCard({ user, profile }: ProfileCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [username, setUsername] = useState(profile?.username || "")
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  const handleSave = async () => {
    setIsLoading(true)

    try {
      const { error } = await supabase
        .from("profiles")
        .update({ username: username.trim() || null })
        .eq("id", user.id)

      if (error) throw error

      setIsEditing(false)
    } catch (error) {
      console.error("Error updating profile:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setUsername(profile?.username || "")
    setIsEditing(false)
  }

  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
      })
    : "Recently"

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <User className="w-5 h-5 text-purple-400" />
          Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={profile?.avatar_url || ""} />
            <AvatarFallback className="bg-purple-600 text-white text-lg">
              {(profile?.username || user.email)?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-2">
                <Label htmlFor="username" className="text-slate-200 text-sm">
                  Username
                </Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Enter username"
                />
              </div>
            ) : (
              <div>
                <h3 className="font-semibold text-white">{profile?.username || "Anonymous User"}</h3>
                <p className="text-slate-400 text-sm">{user.email}</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Subscription</span>
            <span className="text-white capitalize">{profile?.subscription_tier || "Free"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Member since</span>
            <span className="text-white">{memberSince}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button size="sm" onClick={handleSave} disabled={isLoading} className="bg-purple-600 hover:bg-purple-700">
                <Save className="w-4 h-4 mr-1" />
                {isLoading ? "Saving..." : "Save"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCancel}
                className="border-slate-600 text-slate-300 bg-transparent"
              >
                <X className="w-4 h-4 mr-1" />
                Cancel
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsEditing(true)}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit Profile
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
