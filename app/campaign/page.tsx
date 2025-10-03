import { DashboardLayout } from "@/components/dashboard-layout"
import { CampaignManagementPage } from "@/components/modules/campaign-management/campaign-management-page"

export default function CampaignPage() {
  return (
    <DashboardLayout>
      <CampaignManagementPage />
    </DashboardLayout>
  )
}
