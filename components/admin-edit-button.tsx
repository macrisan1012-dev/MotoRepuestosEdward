"use client"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Edit, Settings } from "lucide-react"

interface AdminEditButtonProps {
  onClick: () => void
  label: string
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "default" | "lg"
}

export function AdminEditButton({ onClick, label, variant = "outline", size = "sm" }: AdminEditButtonProps) {
  const { isAdmin } = useAuth()

  if (!isAdmin) return null

  return (
    <Button
      onClick={onClick}
      variant={variant}
      size={size}
      className="bg-red-600 hover:bg-red-700 text-white border-red-600"
    >
      <Edit className="w-4 h-4 mr-2" />
      {label}
    </Button>
  )
}

export function AdminSettingsButton({ onClick }: { onClick: () => void }) {
  const { isAdmin } = useAuth()

  if (!isAdmin) return null

  return (
    <Button onClick={onClick} variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
      <Settings className="w-4 h-4" />
    </Button>
  )
}
