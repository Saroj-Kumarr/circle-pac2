"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { socialData } from "./social-data";
import { AreaChart, DonutChart } from "@tremor/react";
import { AlertTriangle } from "lucide-react";

export function SentimentAnalysis() {
  // Prepare data for sentiment trend chart
  const sentimentTrendData = socialData.sentimentData.map((item) => ({
    date: item.date,
    Positive: item.positive,
    Neutral: item.neutral,
    Negative: item.negative,
  }));

  // Calculate current sentiment distribution
  const latestSentiment =
    socialData.sentimentData[socialData.sentimentData.length - 1];
  const sentimentDistribution = [
    { name: "Positive", value: latestSentiment.positive },
    { name: "Neutral", value: latestSentiment.neutral },
    { name: "Negative", value: latestSentiment.negative },
  ];

  // Detect sentiment spikes
  const sentimentSpikes = [
    {
      date: "2023-06-08",
      type: "positive",
      change: "+15%",
      trigger: "Policy announcement on education",
    },
    {
      date: "2023-06-06",
      type: "negative",
      change: "+8%",
      trigger: "Opponent attack ad",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Sentiment Trend</CardTitle>
            <CardDescription>Tracking sentiment over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-end mb-4">
              <Select defaultValue="7days">
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24 hours</SelectItem>
                  <SelectItem value="7days">7 days</SelectItem>
                  <SelectItem value="30days">30 days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="h-64">
              <AreaChart
                data={sentimentTrendData}
                index="date"
                categories={["Positive", "Neutral", "Negative"]}
                colors={["green", "blue", "red"]}
                showLegend={true}
                showGridLines={false}
                showAnimation
              />
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              Current Sentiment Distribution
            </CardTitle>
            <CardDescription>Overall sentiment breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center">
              <DonutChart
                data={sentimentDistribution}
                category="value"
                index="name"
                colors={["green", "blue", "red"]}
                showAnimation
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-[#4CAF50]" />
            Sentiment Spikes Detected
          </CardTitle>
          <CardDescription>
            Significant changes in sentiment and potential triggers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sentimentSpikes.map((spike, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${
                  spike.type === "positive"
                    ? "border-green-200 bg-green-50"
                    : "border-red-200 bg-red-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">
                      {spike.type === "positive" ? "Positive" : "Negative"}{" "}
                      Sentiment Spike
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {spike.date} • {spike.change} change
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-sm ${
                      spike.type === "positive"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {spike.type === "positive" ? "Opportunity" : "Threat"}
                  </div>
                </div>
                <div className="mt-2">
                  <div className="text-sm font-medium">Potential Trigger:</div>
                  <div>{spike.trigger}</div>
                </div>
                <div className="mt-2 flex justify-end">
                  <button className="text-sm text-primary hover:underline">
                    View Related Mentions
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
