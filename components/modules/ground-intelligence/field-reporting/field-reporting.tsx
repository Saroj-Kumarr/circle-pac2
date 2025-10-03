"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RealTimeUpdates } from "./real-time-updates"
import { PhotoUploads } from "./photo-uploads"
import { DailyReports } from "./daily-reports"

export function FieldReporting() {
  const [activeTab, setActiveTab] = useState("real-time")

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Field Reporting</h2>
        <p className="text-sm text-muted-foreground">
          Receive real-time updates, photo evidence, and daily reports from field agents
        </p>
      </div>

      <Tabs defaultValue="real-time" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 md:w-auto">
          <TabsTrigger value="real-time">Real-time Updates</TabsTrigger>
          <TabsTrigger value="photo-uploads">Photo Uploads</TabsTrigger>
          <TabsTrigger value="daily-reports">Daily Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="real-time" className="mt-6">
          <RealTimeUpdates />
        </TabsContent>
        <TabsContent value="photo-uploads" className="mt-6">
          <PhotoUploads />
        </TabsContent>
        <TabsContent value="daily-reports" className="mt-6">
          <DailyReports />
        </TabsContent>
      </Tabs>
    </div>
  )
}
