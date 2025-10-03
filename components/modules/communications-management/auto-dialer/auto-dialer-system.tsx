"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, PhoneCall, BarChart2 } from "lucide-react"
import AudioFileUploader from "./audio-file-uploader"
import IvrCampaignScheduler from "./ivr-campaign-scheduler"
import CallLogAnalysis from "./call-log-analysis"

export default function AutoDialerSystem() {
  const [activeTab, setActiveTab] = useState("audio")

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 mb-6">
          <TabsTrigger value="audio" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            <span>Audio Files</span>
          </TabsTrigger>
          <TabsTrigger value="ivr" className="flex items-center gap-2">
            <PhoneCall className="h-4 w-4" />
            <span>IVR Campaigns</span>
          </TabsTrigger>
          <TabsTrigger value="logs" className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4" />
            <span>Call Logs</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="audio" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <AudioFileUploader />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ivr" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <IvrCampaignScheduler />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <CallLogAnalysis />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
