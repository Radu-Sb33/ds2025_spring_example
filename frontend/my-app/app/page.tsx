import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Zap, Users, Activity } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold text-balance">Energy Management System</h1>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href="api/login">Login</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Monitor Your Energy Consumption</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Track and manage your energy devices with real-time monitoring and intelligent insights
          </p>
        </div>
      </main>

      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Energy Management System - Monitor, Track, Optimize
        </div>
      </footer>
    </div>
  )
}
