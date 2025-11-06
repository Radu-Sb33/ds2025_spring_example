"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Activity } from "lucide-react"
import { API_ROUTES } from "@/app/utils/API_ROUTES"

interface Device {
  uuid: string
  name: string
  description: string
  maxConsumptionValue: number
  userId: string
}

export function DeviceList() {
  const [devices, setDevices] = useState<Device[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDevices()
  }, [])

  const fetchDevices = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(API_ROUTES.mydevices, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setDevices(data)
      }
    } catch (error) {
      console.error("Failed to fetch devices:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card className="p-6 bg-card border-border">
        <p className="text-muted-foreground text-center">Loading devices...</p>
      </Card>
    )
  }

  if (devices.length === 0) {
    return (
      <Card className="p-12 bg-card border-border text-center">
        <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Devices Yet</h3>
        <p className="text-muted-foreground">Contact your administrator to assign devices to your account</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">My Devices</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {devices.map((device) => (
          <Card key={device.uuid} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                Active
              </Badge>
            </div>
            <h3 className="font-semibold mb-1">{device.name}</h3>
            <p className="text-sm text-muted-foreground mb-4 text-pretty">{device.description}</p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Max Consumption</span>
              <span className="font-semibold text-black">{device.maxConsumptionValue} kW</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
