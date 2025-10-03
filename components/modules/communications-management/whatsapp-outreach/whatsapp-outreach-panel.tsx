"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, MessageCircle, CheckCheck } from "lucide-react"
import VerifiedListUploader from "./verified-list-uploader"
import WhatsappBulkMessenger from "./whatsapp-bulk-messenger"
import ReadReceiptTracker from "./read-receipt-tracker"

export default function WhatsappOutreachPanel() {
  const [activeTab, setActiveTab] = useState("upload")

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 mb-6">
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            <span>Verified Lists</span>
          </TabsTrigger>
          <TabsTrigger value="messaging" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            <span>Bulk Messaging</span>
          </TabsTrigger>
          <TabsTrigger value="tracking" className="flex items-center gap-2">
            <CheckCheck className="h-4 w-4" />
            <span>Read Receipts</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <VerifiedListUploader />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messaging" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <WhatsappBulkMessenger />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <ReadReceiptTracker />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
