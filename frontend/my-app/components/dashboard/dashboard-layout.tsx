"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Zap, LayoutDashboard, Settings, LogOut, Shield } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [role, setRole] = useState<string | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userRole = localStorage.getItem("role")

    if (!token) {
      router.push("/login")
    } else {
      setRole(userRole)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    router.push("/")
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r border-border bg-card p-6 flex flex-col">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <Zap className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Energy System</span>
        </Link>

        <nav className="flex-1 space-y-2">
          <Link href="/api/dashboard">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Button>
          </Link>

          {role === "ADMIN" && (
            <Link href="/api/admin">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Shield className="h-4 w-4" />
                Admin Panel
              </Button>
            </Link>
          )}
        </nav>

        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-destructive hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </aside>

      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  )
}
