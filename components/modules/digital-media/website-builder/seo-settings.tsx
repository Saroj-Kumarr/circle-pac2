"use client";

import type React from "react";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  AlertTriangle,
  Check,
  Info,
  Search,
  Share2,
  FileText,
  Globe,
  BarChart2,
  Tags,
  Save,
  RefreshCw,
} from "lucide-react";

export function SeoSettings() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [seoData, setSeoData] = useState({
    title: "Vote for Jane Smith | Campaign 2023",
    description:
      "Jane Smith is running for office to bring positive change to our community. Learn about her vision and how you can help.",
    keywords: "jane smith, election, campaign, policy, local government",
    ogImage: "/campaign-rally.png",
    canonicalUrl: "https://janesmith2023.com",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSeoData({
      ...seoData,
      [e.target.name]: e.target.value,
    });
  };

  const analyzeSeo = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-medium">Search Engine Optimization</h3>
          <p className="text-muted-foreground">
            Optimize your website for search engines
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={analyzeSeo}
            disabled={isAnalyzing}
          >
            <RefreshCw
              className={`h-4 w-4 mr-1 ${isAnalyzing ? "animate-spin" : ""}`}
            />
            {isAnalyzing ? "Analyzing..." : "Analyze SEO"}
          </Button>
          <Button size="sm">
            <Save className="h-4 w-4 mr-1" />
            Save
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="title" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Meta Title
                </Label>
                <Input
                  id="title"
                  name="title"
                  value={seoData.title}
                  onChange={handleChange}
                  className="mt-2"
                />
                <div className="flex items-center justify-between mt-1">
                  <div className="text-xs text-muted-foreground">
                    {seoData.title.length} characters (Recommended: 50-60)
                  </div>
                  {seoData.title.length >= 50 && seoData.title.length <= 60 ? (
                    <div className="text-xs text-green-600 flex items-center">
                      <Check className="h-3 w-3 mr-1" /> Good length
                    </div>
                  ) : (
                    <div className="text-xs text-[#4CAF50] flex items-center">
                      <AlertTriangle className="h-3 w-3 mr-1" />{" "}
                      {seoData.title.length < 50 ? "Too short" : "Too long"}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label
                  htmlFor="description"
                  className="flex items-center gap-2"
                >
                  <FileText className="h-4 w-4" />
                  Meta Description
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={seoData.description}
                  onChange={handleChange}
                  className="mt-2"
                  rows={3}
                />
                <div className="flex items-center justify-between mt-1">
                  <div className="text-xs text-muted-foreground">
                    {seoData.description.length} characters (Recommended:
                    120-160)
                  </div>
                  {seoData.description.length >= 120 &&
                  seoData.description.length <= 160 ? (
                    <div className="text-xs text-green-600 flex items-center">
                      <Check className="h-3 w-3 mr-1" /> Good length
                    </div>
                  ) : (
                    <div className="text-xs text-[#4CAF50] flex items-center">
                      <AlertTriangle className="h-3 w-3 mr-1" />{" "}
                      {seoData.description.length < 120
                        ? "Too short"
                        : "Too long"}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="keywords" className="flex items-center gap-2">
                  <Tags className="h-4 w-4" />
                  Meta Keywords
                </Label>
                <Input
                  id="keywords"
                  name="keywords"
                  value={seoData.keywords}
                  onChange={handleChange}
                  className="mt-2"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  Separate keywords with commas (e.g., election, campaign,
                  local)
                </div>
              </div>

              <div>
                <Label htmlFor="ogImage" className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Social Media Image URL
                </Label>
                <Input
                  id="ogImage"
                  name="ogImage"
                  value={seoData.ogImage}
                  onChange={handleChange}
                  className="mt-2"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  Recommended size: 1200 x 630 pixels (2:1 ratio)
                </div>
              </div>

              <div>
                <Label
                  htmlFor="canonicalUrl"
                  className="flex items-center gap-2"
                >
                  <Globe className="h-4 w-4" />
                  Canonical URL
                </Label>
                <Input
                  id="canonicalUrl"
                  name="canonicalUrl"
                  value={seoData.canonicalUrl}
                  onChange={handleChange}
                  className="mt-2"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  The preferred URL for this page for search engines
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                <Search className="h-5 w-5" />
                Search Preview
              </h3>
              <div className="border p-4 rounded-md">
                <div className="text-blue-600 text-lg font-medium">
                  {seoData.title}
                </div>
                <div className="text-green-600 text-xs mt-1">
                  {seoData.canonicalUrl}
                </div>
                <div className="mt-2 text-sm">{seoData.description}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-3 flex items-center gap-2">
                <BarChart2 className="h-5 w-5" />
                SEO Score
              </h3>
              <div className="flex items-center justify-center">
                <div className="h-32 w-32 rounded-full border-8 border-green-500 flex items-center justify-center">
                  <div className="text-3xl font-bold">86%</div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Title</span>
                  <span className="text-green-600 flex items-center">
                    <Check className="h-3 w-3 mr-1" /> Good
                  </span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Description</span>
                  <span className="text-green-600 flex items-center">
                    <Check className="h-3 w-3 mr-1" /> Good
                  </span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Keywords</span>
                  <span className="text-[#4CAF50] flex items-center">
                    <AlertTriangle className="h-3 w-3 mr-1" /> Improve
                  </span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Social Media</span>
                  <span className="text-green-600 flex items-center">
                    <Check className="h-3 w-3 mr-1" /> Good
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-3 flex items-center gap-2">
                <Info className="h-5 w-5" />
                SEO Tips
              </h3>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center">
                    <AlertTriangle className="h-3 w-3 text-[#4CAF50]" />
                  </div>
                  <p className="text-sm">
                    Add more specific keywords related to your campaign focus
                    areas.
                  </p>
                </div>
                <div className="flex gap-2">
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                    <Check className="h-3 w-3 text-green-600" />
                  </div>
                  <p className="text-sm">
                    Your meta title is a good length and includes your candidate
                    name.
                  </p>
                </div>
                <div className="flex gap-2">
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                    <Check className="h-3 w-3 text-green-600" />
                  </div>
                  <p className="text-sm">
                    Your description is clear and includes a call to action.
                  </p>
                </div>
                <div className="flex gap-2">
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center">
                    <AlertTriangle className="h-3 w-3 text-[#4CAF50]" />
                  </div>
                  <p className="text-sm">
                    Consider adding location-specific keywords to improve local
                    SEO.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
