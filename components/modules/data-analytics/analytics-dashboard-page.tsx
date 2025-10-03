"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SentimentHeatmapSection from "./sentiment-analysis/sentiment-heatmap-section";
import { LiveCampaignDashboardSection } from "./campaign-dashboard/live-campaign-dashboard-section";
import { BoothAnalyticsSection } from "./booth-analytics/booth-analytics-section";
import { t } from "i18next";

export function AnalyticsDashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="container mx-auto py-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">{t("data_analytics_title")}</h1>
        <p className="text-muted-foreground">{t("data_analytics_desc")}</p>
      </div>

      <Tabs
        defaultValue="dashboard"
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="dashboard">{t("live_dashboard")}</TabsTrigger>
          <TabsTrigger value="sentiment">{t("sentiment_heatmap")}</TabsTrigger>
          <TabsTrigger value="booth">{t("booth_analytics")}</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <LiveCampaignDashboardSection />
        </TabsContent>

        <TabsContent value="sentiment" className="space-y-6">
          <SentimentHeatmapSection />
        </TabsContent>

        <TabsContent value="booth" className="space-y-6">
          <BoothAnalyticsSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}
