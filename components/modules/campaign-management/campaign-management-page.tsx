"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VolunteerDashboard } from "./volunteer-dashboard/volunteer-dashboard";
import { CanvassingApp } from "./canvassing-app/canvassing-app";
import { BoothManagementPanel } from "./booth-management/booth-management-panel";
import { t } from "i18next";

export function CampaignManagementPage() {
  const [activeTab, setActiveTab] = useState("volunteers");

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {t("campaign_management_title")}
        </h1>
        <p className="text-muted-foreground">{t("campaign_management_desc")}</p>
      </div>

      <Tabs
        defaultValue="volunteers"
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-3 md:w-auto">
          <TabsTrigger value="volunteers">{t("tab_volunteers")}</TabsTrigger>
          <TabsTrigger value="canvassing">{t("tab_canvassing")}</TabsTrigger>
          <TabsTrigger value="booths">{t("tab_booths")}</TabsTrigger>
        </TabsList>

        <TabsContent value="volunteers" className="space-y-4">
          <VolunteerDashboard />
        </TabsContent>

        <TabsContent value="canvassing" className="space-y-4">
          <CanvassingApp />
        </TabsContent>

        <TabsContent value="booths" className="space-y-4">
          <BoothManagementPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
