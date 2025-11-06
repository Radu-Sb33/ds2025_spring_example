import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AdminDeviceManager } from "@/components/admin/admin-device-manager"
import { AdminUserManager } from "@/components/admin/admin-user-manager"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Manage users and devices</p>
        </div>

        <Tabs defaultValue="devices" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="devices">Devices</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>
          <TabsContent value="devices" className="mt-6">
            <AdminDeviceManager />
          </TabsContent>
          <TabsContent value="users" className="mt-6">
            <AdminUserManager />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
