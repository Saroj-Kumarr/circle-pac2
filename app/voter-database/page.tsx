import { DashboardLayout } from "@/components/dashboard-layout"
import { VoterDatabasePage } from "@/components/modules/voter-database/voter-database-page"

export default function VoterDatabase() {
  return (
    <DashboardLayout>
      <VoterDatabasePage />
    </DashboardLayout>
  )
}
