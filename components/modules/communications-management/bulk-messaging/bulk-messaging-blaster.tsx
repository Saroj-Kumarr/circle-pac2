"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Calendar, BarChart2 } from "lucide-react";
import TemplateBuilder from "./template-builder";
import CampaignScheduler from "./campaign-scheduler";
import DeliveryTracking from "./delivery-tracking";
import { t } from "i18next";

export default function BulkMessagingBlaster() {
  const [activeTab, setActiveTab] = useState("templates");

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 mb-6">
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span>{t("bulk_tabs_templates")}</span>
          </TabsTrigger>
          <TabsTrigger value="scheduler" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{t("bulk_tabs_scheduler")}</span>
          </TabsTrigger>
          <TabsTrigger value="tracking" className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4" />
            <span>{t("bulk_tabs_tracking")}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <TemplateBuilder />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduler" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <CampaignScheduler />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <DeliveryTracking />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
