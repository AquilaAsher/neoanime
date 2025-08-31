"use client"

import type React from "react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

interface SearchBarProps {
  initialValue?: string
}

export function SearchBar({ initialValue = "" }: SearchBarProps) {
  const [search, setSearch] = useState(initialValue)
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams(searchParams)

    if (search.trim()) {
      params.set("search", search.trim())
    } else {
      params.delete("search")
    }

    router.push(`/browse?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto">
      <Input
        type="text"
        placeholder="Search anime..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
      />
      <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
        <Search className="w-4 h-4" />
      </Button>
    </form>
  )
}
