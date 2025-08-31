"use client"

import { useEffect, useState } from "react"
import AdminLoginModal from "./admin-login-modal"

export default function KeyboardShortcutHandler() {
  const [showAdminModal, setShowAdminModal] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === "S") {
        event.preventDefault()
        setShowAdminModal(true)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return <AdminLoginModal isOpen={showAdminModal} onClose={() => setShowAdminModal(false)} />
}
