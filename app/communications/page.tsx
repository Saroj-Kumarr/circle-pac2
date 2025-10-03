import { DashboardLayout } from "@/components/dashboard-layout"
import CommunicationsManagementPage from "@/components/modules/communications-management/communications-management-page"

export default function CommunicationsPage() {
  return (
    <DashboardLayout>
      <CommunicationsManagementPage />
    </DashboardLayout>
  )
}
