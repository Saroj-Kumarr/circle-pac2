"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Download, Info } from "lucide-react";

// Helper function to get color based on sentiment value
function getSentimentColor(sentiment: number): string {
  if (sentiment > 50) return "#16a34a"; // green-600
  if (sentiment > 25) return "#84cc16"; // lime-500
  if (sentiment > -25) return "#facc15"; // yellow-400
  if (sentiment > -50) return "#f97316"; // [#66BB6A]
  return "#dc2626"; // red-600
}

// Telangana district data
const telanganaDistrictData = [
  {
    name: "Hyderabad",
    sentiment: 45,
    population: 700000,
    position: { x: 50, y: 50 },
  },
  {
    name: "Rangareddy",
    sentiment: 35,
    population: 580000,
    position: { x: 60, y: 55 },
  },
  {
    name: "Medchal",
    sentiment: 30,
    population: 480000,
    position: { x: 45, y: 40 },
  },
  {
    name: "Warangal",
    sentiment: -15,
    population: 380000,
    position: { x: 75, y: 35 },
  },
  {
    name: "Karimnagar",
    sentiment: -25,
    population: 350000,
    position: { x: 65, y: 25 },
  },
  {
    name: "Nizamabad",
    sentiment: 10,
    population: 320000,
    position: { x: 40, y: 20 },
  },
  {
    name: "Khammam",
    sentiment: -40,
    population: 290000,
    position: { x: 80, y: 60 },
  },
  {
    name: "Nalgonda",
    sentiment: 5,
    population: 270000,
    position: { x: 60, y: 70 },
  },
  {
    name: "Mahabubnagar",
    sentiment: -30,
    population: 250000,
    position: { x: 30, y: 75 },
  },
  {
    name: "Adilabad",
    sentiment: 20,
    population: 220000,
    position: { x: 25, y: 15 },
  },
];

// Key issues data
const keyIssues = [
  { name: "Water Resources", sentiment: 35, volume: 45000 },
  { name: "IT Jobs", sentiment: 25, volume: 38000 },
  { name: "Agriculture", sentiment: -20, volume: 52000 },
  { name: "Healthcare", sentiment: -45, volume: 30000 },
  { name: "Education", sentiment: 15, volume: 25000 },
  { name: "Infrastructure", sentiment: 40, volume: 20000 },
  { name: "Public Transport", sentiment: -15, volume: 18000 },
];

// Demographic sentiment data
const demographicSentiment = [
  { group: "18-24", positive: 65, neutral: 20, negative: 15 },
  { group: "25-34", positive: 55, neutral: 25, negative: 20 },
  { group: "35-44", positive: 45, neutral: 30, negative: 25 },
  { group: "45-54", positive: 40, neutral: 30, negative: 30 },
  { group: "55-64", positive: 35, neutral: 35, negative: 30 },
  { group: "65+", positive: 30, neutral: 35, negative: 35 },
  { group: "Urban", positive: 60, neutral: 25, negative: 15 },
  { group: "Suburban", positive: 45, neutral: 30, negative: 25 },
  { group: "Rural", positive: 35, neutral: 30, negative: 35 },
  { group: "Male", positive: 50, neutral: 25, negative: 25 },
  { group: "Female", positive: 45, neutral: 30, negative: 25 },
];

// Export the component as a named export
export function SentimentHeatmapSection() {
  const [timeRange, setTimeRange] = useState("30days");

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold">Voter Sentiment Heatmap</h2>
          <p className="text-muted-foreground">
            Geographical visualization of voter sentiment across Telangana
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="district" className="space-y-4">
        <TabsList>
          <TabsTrigger value="district">District View</TabsTrigger>
          <TabsTrigger value="issues">Key Issues</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
        </TabsList>

        <TabsContent value="district" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="relative flex-1 min-h-[400px] lg:min-h-[500px]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full h-full">
                      {/* Base map of Telangana */}
                      <Image
                        src="/telangana-map.png"
                        alt="Telangana Map"
                        width={800}
                        height={600}
                        className="w-full h-full object-contain"
                      />

                      {/* Overlay heatmap markers */}
                      {telanganaDistrictData.map((district, index) => (
                        <div
                          key={index}
                          className="absolute flex items-center justify-center"
                          style={{
                            left: `${district.position.x}%`,
                            top: `${district.position.y}%`,
                            transform: "translate(-50%, -50%)",
                          }}
                        >
                          <div
                            className="rounded-full flex items-center justify-center text-xs font-medium text-white"
                            style={{
                              width: `${Math.max(
                                30,
                                district.population / 10000
                              )}px`,
                              height: `${Math.max(
                                30,
                                district.population / 10000
                              )}px`,
                              backgroundColor: getSentimentColor(
                                district.sentiment
                              ),
                              opacity: 0.8,
                            }}
                          >
                            {district.sentiment > 0 ? "+" : ""}
                            {district.sentiment}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-64 space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-medium">Sentiment Legend</h3>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: "#16a34a" }}
                        ></div>
                        <span className="text-sm">Very Positive ({">"}50)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: "#84cc16" }}
                        ></div>
                        <span className="text-sm">Positive (25-50)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: "#facc15" }}
                        ></div>
                        <span className="text-sm">Neutral (-25 to 25)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: "#f97316" }}
                        ></div>
                        <span className="text-sm">Negative (-50 to -25)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: "#dc2626" }}
                        ></div>
                        <span className="text-sm">Very Negative ({">"}50)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-medium">Top Districts by Sentiment</h3>
                    <div className="space-y-2">
                      {telanganaDistrictData
                        .sort((a, b) => b.sentiment - a.sentiment)
                        .slice(0, 5)
                        .map((district, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center"
                          >
                            <span className="text-sm">{district.name}</span>
                            <span
                              className={`text-sm font-medium ${
                                district.sentiment > 0
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {district.sentiment > 0 ? "+" : ""}
                              {district.sentiment}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-medium">
                      Bottom Districts by Sentiment
                    </h3>
                    <div className="space-y-2">
                      {telanganaDistrictData
                        .sort((a, b) => a.sentiment - b.sentiment)
                        .slice(0, 5)
                        .map((district, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center"
                          >
                            <span className="text-sm">{district.name}</span>
                            <span
                              className={`text-sm font-medium ${
                                district.sentiment > 0
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {district.sentiment > 0 ? "+" : ""}
                              {district.sentiment}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Sentiment Trends</CardTitle>
              <CardDescription>
                How sentiment has changed over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-center justify-center bg-muted/30 rounded-md">
                <p className="text-muted-foreground">
                  Sentiment trend chart would be displayed here.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="issues">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Key Issues by Sentiment</CardTitle>
              <CardDescription>
                How voters feel about important campaign issues
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {keyIssues.map((issue, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{issue.name}</span>
                      <span
                        className={`text-sm font-medium ${
                          issue.sentiment > 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {issue.sentiment > 0 ? "+" : ""}
                        {issue.sentiment}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2.5">
                      <div
                        className="h-2.5 rounded-full"
                        style={{
                          width: `${Math.abs(issue.sentiment) * 5}%`,
                          backgroundColor:
                            issue.sentiment > 0 ? "#16a34a" : "#dc2626",
                          maxWidth: "100%",
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Volume: {issue.volume.toLocaleString()}</span>
                      <span className="flex items-center gap-1">
                        <Info className="h-3 w-3" />
                        <span>Based on social media and survey data</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographics">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">
                Sentiment by Demographics
              </CardTitle>
              <CardDescription>
                How different demographic groups feel about our campaign
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-medium">Age Groups</h3>
                  {demographicSentiment
                    .filter((d) =>
                      [
                        "18-24",
                        "25-34",
                        "35-44",
                        "45-54",
                        "55-64",
                        "65+",
                      ].includes(d.group)
                    )
                    .map((demo, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span>{demo.group}</span>
                          <span className="text-sm">
                            {demo.positive}% Positive
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2.5 flex">
                          <div
                            className="h-2.5 rounded-l-full bg-green-600"
                            style={{ width: `${demo.positive}%` }}
                          ></div>
                          <div
                            className="h-2.5 bg-yellow-400"
                            style={{ width: `${demo.neutral}%` }}
                          ></div>
                          <div
                            className="h-2.5 rounded-r-full bg-red-600"
                            style={{ width: `${demo.negative}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">Location & Gender</h3>
                  {demographicSentiment
                    .filter((d) =>
                      ["Urban", "Suburban", "Rural", "Male", "Female"].includes(
                        d.group
                      )
                    )
                    .map((demo, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span>{demo.group}</span>
                          <span className="text-sm">
                            {demo.positive}% Positive
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2.5 flex">
                          <div
                            className="h-2.5 rounded-l-full bg-green-600"
                            style={{ width: `${demo.positive}%` }}
                          ></div>
                          <div
                            className="h-2.5 bg-yellow-400"
                            style={{ width: `${demo.neutral}%` }}
                          ></div>
                          <div
                            className="h-2.5 rounded-r-full bg-red-600"
                            style={{ width: `${demo.negative}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Also export as default
export default SentimentHeatmapSection;
