"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { VoterPersonas } from "./voter-personas"
import { RetargetingLists } from "./retargeting-lists"
import { CampaignROI } from "./campaign-roi"
import { adData } from "./ad-data"
import { Plus, RefreshCw } from "lucide-react"

export function AdManager() {
  const [activeTab, setActiveTab] = useState("personas")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1500)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)]">
      <div className="p-4 border-b flex justify-between items-center bg-card">
        <h3 className="font-medium">Ad Campaign Manager</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-1 ${isRefreshing ? "animate-spin" : ""}`} />
            {isRefreshing ? "Refreshing..." : "Refresh Data"}
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            New Campaign
          </Button>
        </div>
      </div>

      <Tabs defaultValue="personas" value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="border-b px-4">
          <TabsList className="mt-2">
            <TabsTrigger value="personas">Voter Personas</TabsTrigger>
            <TabsTrigger value="retargeting">Retargeting Lists</TabsTrigger>
            <TabsTrigger value="roi">Campaign ROI</TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <TabsContent value="personas" className="h-full mt-0">
            <VoterPersonas personas={adData.personas} />
          </TabsContent>

          <TabsContent value="retargeting" className="h-full mt-0">
            <RetargetingLists lists={adData.retargetingLists} />
          </TabsContent>

          <TabsContent value="roi" className="h-full mt-0">
            <CampaignROI campaigns={adData.campaigns} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
