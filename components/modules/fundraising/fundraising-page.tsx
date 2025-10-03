"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DonorCRM } from "./donor-crm/donor-crm";
import { ComplianceDashboard } from "./compliance-dashboard/compliance-dashboard";
import { CreditCard, FileText } from "lucide-react";
import { t } from "i18next";

export function FundraisingPage() {
  const [activeTab, setActiveTab] = useState("donor-crm");

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {t("fundraising_title")}
        </h1>
        <p className="text-muted-foreground">{t("fundraising_subtitle")}</p>
      </div>

      <Tabs
        defaultValue="donor-crm"
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="donor-crm" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            <span>{t("tab_donor_crm")}</span>
          </TabsTrigger>
          <TabsTrigger value="compliance" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span>{t("tab_compliance")}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="donor-crm" className="space-y-4">
          <DonorCRM />
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <ComplianceDashboard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
