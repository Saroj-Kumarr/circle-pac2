import { DashboardLayout } from "@/components/dashboard-layout"
import { VoterProfilePage } from "@/components/modules/voter-profile/voter-profile-page"
import { voterData } from "@/components/modules/voter-database/data/voter-data"

export default function VoterProfile({ params }: { params: { id: string } }) {
  // Find the voter by ID
  const voter = voterData.find((voter) => voter.id === params.id)

  // If voter not found, show error
  if (!voter) {
    return (
      <DashboardLayout>
        <div className="p-6">
          <h1 className="text-2xl font-bold">Voter Not Found</h1>
          <p className="mt-2">The voter with ID {params.id} could not be found.</p>
        </div>
      </DashboardLayout>
    )
  }

  // If voter found, show profile
  return (
    <DashboardLayout>
      <div className="p-6">
        <VoterProfilePage voter={voter} />
      </div>
    </DashboardLayout>
  )
}
