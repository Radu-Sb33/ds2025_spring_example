"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DeviceList } from "@/components/devices/device-list"
import { Card } from "@/components/ui/card"
import { Activity, Zap, TrendingUp } from "lucide-react"
import { useEffect, useState } from "react"
import { API_ROUTES } from "../../utils/API_ROUTES"

interface Device {
  uuid: string
  name: string
  description: string
  maxConsumptionValue: number
  userId: string
}

export default function DashboardPage() {

    const [devices, setDevices] = useState<Device[]>([]);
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
        } 
      }

      const deviceAverageConsumption = devices.length > 0 ? devices.reduce((sum, device) => sum + device.maxConsumptionValue, 0) / devices.length : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Monitor your energy devices and consumption</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Devices</span>
              <Activity className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold">{devices.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active devices</p>
          </Card>

          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Avg Consumption</span>
              <Zap className="h-4 w-4 text-accent" />
            </div>
            <div className="text-2xl font-bold">{deviceAverageConsumption} kW</div>
            <p className="text-xs text-muted-foreground mt-1">Per device</p>
          </Card>

          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Status</span>
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold">Normal</div>
            <p className="text-xs text-muted-foreground mt-1">All systems operational</p>
          </Card>
        </div>

        <DeviceList />
      </div>
    </DashboardLayout>
  )
}
