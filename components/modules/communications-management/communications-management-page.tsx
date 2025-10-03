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
import BulkMessagingBlaster from "./bulk-messaging/bulk-messaging-blaster";
import AutoDialerSystem from "./auto-dialer/auto-dialer-system";
import WhatsappOutreachPanel from "./whatsapp-outreach/whatsapp-outreach-panel";
import { MessageSquare, Phone, MessageCircle } from "lucide-react";
import { t } from "i18next";

export default function CommunicationsManagementPage() {
  const [activeTab, setActiveTab] = useState("bulk-messaging");

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {t("comms_title")}
        </h1>
        <p className="text-muted-foreground">{t("comms_subtitle")}</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 mb-8">
          <TabsTrigger
            value="bulk-messaging"
            className="flex items:center gap-2"
          >
            <MessageSquare className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tabs_bulk")}</span>
            <span className="sm:hidden">{t("tabs_bulk_short")}</span>
          </TabsTrigger>
          <TabsTrigger value="auto-dialer" className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tabs_dialer")}</span>
            <span className="sm:hidden">{t("tabs_dialer_short")}</span>
          </TabsTrigger>
          <TabsTrigger value="whatsapp" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">{t("tabs_whatsapp")}</span>
            <span className="sm:hidden">{t("tabs_whatsapp_short")}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bulk-messaging" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("bulk_title")}</CardTitle>
              <CardDescription>{t("bulk_desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <BulkMessagingBlaster />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auto-dialer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("dialer_title")}</CardTitle>
              <CardDescription>{t("dialer_desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <AutoDialerSystem />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="whatsapp" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("whatsapp_title")}</CardTitle>
              <CardDescription>{t("whatsapp_desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <WhatsappOutreachPanel />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
