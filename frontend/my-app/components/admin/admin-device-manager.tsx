"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2, Plus, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {API_ROUTES} from "../../app/utils/API_ROUTES"
import {fetchFunction} from "../../app/utils/fetchFunction"

interface Device {
  uuid: string
  name: string
  description: string
  userId: string | null
  maxConsumptionValue: number
}

interface User {
  id: string
  name: string
  email: string
}

export function AdminDeviceManager() {
  const [devices, setDevices] = useState<Device[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    maxConsumptionValue: "",
  })

  useEffect(() => {
    (async () => {
      setLoading(true)
      await fetchDevices()
      await fetchUsers()
      setLoading(false)
    })()
  }, [])
  
  const fetchDevices = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setDevices([])
        return
      }
      const devices = await fetchFunction(API_ROUTES.getAllDevices, token).catch(() => [])
      setDevices(devices || [])
    } catch (error) {
      console.error("Failed to fetch devices:", error)
      setDevices([])
    }
  }

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setUsers([])
        return
      }
      const users = await fetchFunction(API_ROUTES.getAllUsers, token).catch(() => [])
      setUsers(users || [])
    } catch (error) {
      console.error("Failed to fetch users:", error)
      setUsers([])
    }
  }

  const handleCreateDevice = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(API_ROUTES.createDevice, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          maxConsumptionValue: Number.parseFloat(formData.maxConsumptionValue),
        }),
      })

      if (response.ok) {
        setOpen(false)
        setFormData({ name: "", description: "", maxConsumptionValue: "" })
        fetchDevices()
      }
    } catch (error) {
      console.error("Failed to create device:", error)
    }
  }

  const handleDeleteDevice = async (id: string) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(API_ROUTES.deleteDevice(id), {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      fetchDevices()
    } catch (error) {
      console.error("Failed to delete device:", error)
    }
  }

  const handleAssignDevice = async (deviceId: string, userId: string) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(API_ROUTES.assignDeviceToUser(deviceId, userId), {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      })
      fetchDevices()
    } catch (error) {
      console.error("Failed to assign device:", error)
    }
  }

  if (loading) {
    return (
      <Card className="p-6 bg-card border-border">
        <p className="text-muted-foreground">Loading...</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Device Management</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Device
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Create New Device</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateDevice} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Device Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxConsumption">Max Consumption (kW)</Label>
                <Input
                  id="maxConsumption"
                  type="number"
                  step="0.1"
                  value={formData.maxConsumptionValue}
                  onChange={(e) => setFormData({ ...formData, maxConsumptionValue: e.target.value })}
                  required
                  className="bg-secondary border-border"
                />
              </div>
              <Button type="submit" className="w-full">
                Create Device
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {devices.map((device) => (
          <Card key={device.uuid} className="p-6 bg-card border-border">
            <div className="flex items-start justify-between">
              <div className="flex gap-4 flex-1">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold mb-1">{device.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2 text-pretty">{device.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Max: <span className="text-black font-semibold">{device.maxConsumptionValue} kW</span>
                    </span>
                    {device.userId ? (
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        Assigned
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                        Unassigned
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Select onValueChange={(userId) => handleAssignDevice(device.uuid, userId)}
                  defaultValue={device.userId ?? "Assign to user"}>
                  <SelectTrigger className="w-[180px] bg-secondary border-border">
                    <SelectValue placeholder=
                    {
                      device.userId
                        ? users.find((u) => u.id === device.userId)?.name || "Unknown user"
                        : "Assign to user"
                    } />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteDevice(device.uuid)}
                  className="text-destructive hover:text-destructive"
                >
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
