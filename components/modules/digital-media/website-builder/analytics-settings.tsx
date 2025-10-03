"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Save,
  RefreshCw,
  Activity,
  BarChart2,
  Globe,
  Users,
} from "lucide-react";

export function AnalyticsSettings() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-medium">Website Analytics</h3>
          <p className="text-muted-foreground">
            Configure analytics tracking for your campaign website
          </p>
        </div>
        <Button>
          <Save className="h-4 w-4 mr-1" />
          Save
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-medium mb-2">Google Analytics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="ga-enabled" className="cursor-pointer">
                    Enable Google Analytics
                  </Label>
                  <Switch id="ga-enabled" defaultChecked />
                </div>
                <div>
                  <Label htmlFor="ga-id">Google Analytics ID</Label>
                  <Input
                    id="ga-id"
                    placeholder="G-XXXXXXXXXX"
                    defaultValue="G-ABC123XYZ"
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Your Google Analytics ID (starts with "G-" for GA4)
                  </p>
                </div>
                <div>
                  <Label htmlFor="ga-code">
                    Custom Google Analytics Code (Optional)
                  </Label>
                  <Textarea
                    id="ga-code"
                    placeholder="Paste your Google Analytics code here"
                    className="mt-2 font-mono text-xs"
                    rows={6}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-medium mb-2">Facebook Pixel</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="fb-enabled" className="cursor-pointer">
                    Enable Facebook Pixel
                  </Label>
                  <Switch id="fb-enabled" defaultChecked />
                </div>
                <div>
                  <Label htmlFor="fb-id">Facebook Pixel ID</Label>
                  <Input
                    id="fb-id"
                    placeholder="XXXXXXXXXXXXXXXXXX"
                    defaultValue="987654321098765"
                    className="mt-2"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-medium mb-2">Other Analytics Tools</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="hotjar-enabled" className="cursor-pointer">
                    Enable Hotjar
                  </Label>
                  <Switch id="hotjar-enabled" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="gtm-enabled" className="cursor-pointer">
                    Enable Google Tag Manager
                  </Label>
                  <Switch id="gtm-enabled" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="linkedin-enabled" className="cursor-pointer">
                    Enable LinkedIn Insight Tag
                  </Label>
                  <Switch id="linkedin-enabled" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="custom-enabled" className="cursor-pointer">
                    Enable Custom Script
                  </Label>
                  <Switch id="custom-enabled" />
                </div>
                <div>
                  <Label htmlFor="custom-code">
                    Custom Tracking Code (Optional)
                  </Label>
                  <Textarea
                    id="custom-code"
                    placeholder="Paste your custom tracking code here"
                    className="mt-2 font-mono text-xs"
                    rows={6}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-3 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Analytics Overview
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-blue-500" />
                    <span>Page Views</span>
                  </div>
                  <div className="font-medium">12,458</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    <span>Unique Visitors</span>
                  </div>
                  <div className="font-medium">5,842</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart2 className="h-4 w-4 text-[#4CAF50]" />
                    <span>Conversion Rate</span>
                  </div>
                  <div className="font-medium">3.2%</div>
                </div>
              </div>
              <div className="mt-4">
                <Button variant="outline" size="sm" className="w-full">
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Refresh Stats
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-3">Privacy Settings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="cookie-banner" className="cursor-pointer">
                    Show Cookie Consent Banner
                  </Label>
                  <Switch id="cookie-banner" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="anonymize-ip" className="cursor-pointer">
                    Anonymize IP Addresses
                  </Label>
                  <Switch id="anonymize-ip" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="respect-dnt" className="cursor-pointer">
                    Respect Do Not Track
                  </Label>
                  <Switch id="respect-dnt" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="campaign-only" className="cursor-pointer">
                    Campaign Tracking Only
                  </Label>
                  <Switch id="campaign-only" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-3">Integration Status</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Google Analytics</span>
                  <span className="text-sm text-green-600 font-medium">
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Facebook Pixel</span>
                  <span className="text-sm text-green-600 font-medium">
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>LinkedIn Insight</span>
                  <span className="text-sm text-green-600 font-medium">
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Hotjar</span>
                  <span className="text-sm text-muted-foreground">
                    Not Connected
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Google Tag Manager</span>
                  <span className="text-sm text-muted-foreground">
                    Not Connected
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
