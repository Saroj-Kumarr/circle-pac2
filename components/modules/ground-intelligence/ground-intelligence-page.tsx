"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SurveyCreator } from "./survey-creator/survey-creator";
import { LiveGeoTracking } from "./live-geo-tracking/live-geo-tracking";
import { FieldReporting } from "./field-reporting/field-reporting";
import { t } from "i18next";

export function GroundIntelligencePage() {
  const [activeTab, setActiveTab] = useState("survey-creator");

  return (
    <div className="flex flex-col space-y-6 p-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {t("ground_intelligence_title")}
        </h1>
        <p className="text-muted-foreground">
          {t("ground_intelligence_subtitle")}
        </p>
      </div>

      <Tabs
        defaultValue="survey-creator"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-3 md:w-auto">
          <TabsTrigger value="survey-creator">
            {t("tab_survey_creator")}
          </TabsTrigger>
          <TabsTrigger value="live-geo-tracking">
            {t("tab_live_geo_tracking")}
          </TabsTrigger>
          <TabsTrigger value="field-reporting">
            {t("tab_field_reporting")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="survey-creator" className="mt-6">
          <SurveyCreator />
        </TabsContent>

        <TabsContent value="live-geo-tracking" className="mt-6">
          <LiveGeoTracking />
        </TabsContent>

        <TabsContent value="field-reporting" className="mt-6">
          <FieldReporting />
        </TabsContent>
      </Tabs>
    </div>
  );
}
