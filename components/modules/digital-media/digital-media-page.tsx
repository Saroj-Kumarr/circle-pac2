"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { WebsiteBuilder } from "./website-builder/website-builder";
import { SocialListeningTool } from "./social-listening/social-listening-tool";
import { AdManager } from "./ad-manager/ad-manager";
import { ContentCalendar } from "./content-calendar/content-calendar";
import { AssetLibrary } from "./asset-library/asset-library";
import { Globe, BarChart2, Target, Calendar, ImageIcon } from "lucide-react";
import { t } from "i18next";

export function DigitalMediaPage() {
  const [activeTab, setActiveTab] = useState("website");

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          {t("digital_media_title")}
        </h1>
        <p className="text-muted-foreground">{t("digital_media_subtitle")}</p>
      </div>

      <Tabs
        defaultValue="website"
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid grid-cols-3 md:grid-cols-5 lg:w-[600px]">
          <TabsTrigger value="website" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tab_website")}</span>
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tab_social")}</span>
          </TabsTrigger>
          <TabsTrigger value="ads" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tab_ads")}</span>
          </TabsTrigger>
          <TabsTrigger value="calendar" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tab_calendar")}</span>
          </TabsTrigger>
          <TabsTrigger value="assets" className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tab_assets")}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="website" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("website_builder_title")}</CardTitle>
              <CardDescription>{t("website_builder_desc")}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <WebsiteBuilder />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("social_listening_title")}</CardTitle>
              <CardDescription>{t("social_listening_desc")}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <SocialListeningTool />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ads" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("ad_manager_title")}</CardTitle>
              <CardDescription>{t("ad_manager_desc")}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <AdManager />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("content_calendar_title")}</CardTitle>
              <CardDescription>{t("content_calendar_desc")}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ContentCalendar />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("asset_library_title")}</CardTitle>
              <CardDescription>{t("asset_library_desc")}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <AssetLibrary />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
