"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AuthContextType {
  isAdmin: boolean
  userName: string
  login: (username: string, password: string) => boolean
  logout: () => void
  checkAuth: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [userName, setUserName] = useState("")

  const login = (username: string, password: string): boolean => {
    if (username === "jesus.ballesteros10@hotmail.com" && password === "2964Galvis") {
      localStorage.setItem("adminAuth", "true")
      localStorage.setItem("adminName", "Jesús")
      setIsAdmin(true)
      setUserName("Jesús")
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem("adminAuth")
    localStorage.removeItem("adminName")
    setIsAdmin(false)
    setUserName("")
  }

  const checkAuth = () => {
    const adminAuth = localStorage.getItem("adminAuth")
    const adminName = localStorage.getItem("adminName")
    if (adminAuth === "true") {
      setIsAdmin(true)
      setUserName(adminName || "Jesús")
    }
  }

  useEffect(() => {
    checkAuth()
  }, [])

  return <AuthContext.Provider value={{ isAdmin, userName, login, logout, checkAuth }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
