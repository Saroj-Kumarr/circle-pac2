"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { socialData } from "./social-data"
import { AreaChart, BarChart } from "@tremor/react"
import { Twitter, Facebook, Instagram } from "lucide-react"

interface HashtagMonitorProps {
  hashtags: string[]
}

export function HashtagMonitor({ hashtags }: HashtagMonitorProps) {
  const [timeRange, setTimeRange] = useState("7days")
  const [selectedHashtag, setSelectedHashtag] = useState(hashtags[0] || "election2023")

  // Filter mentions by selected hashtag
  const filteredMentions = socialData.mentions.filter((mention) => mention.hashtags.includes(selectedHashtag))

  // Prepare data for volume chart
  const volumeData = socialData.hashtagVolume[selectedHashtag as keyof typeof socialData.hashtagVolume] || []
  const dates = ["2023-06-04", "2023-06-05", "2023-06-06", "2023-06-07", "2023-06-08", "2023-06-09", "2023-06-10"]

  const volumeChartData = dates.map((date, index) => ({
    date,
    Volume: volumeData[index] || 0,
  }))

  // Platform distribution
  const platforms = {
    twitter: filteredMentions.filter((m) => m.platform === "twitter").length,
    facebook: filteredMentions.filter((m) => m.platform === "facebook").length,
    instagram: filteredMentions.filter((m) => m.platform === "instagram").length,
  }

  const platformData = [
    { name: "Twitter", value: platforms.twitter },
    { name: "Facebook", value: platforms.facebook },
    { name: "Instagram", value: platforms.instagram },
  ]

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "twitter":
        return <Twitter className="h-4 w-4 text-blue-400" />
      case "facebook":
        return <Facebook className="h-4 w-4 text-blue-600" />
      case "instagram":
        return <Instagram className="h-4 w-4 text-pink-500" />
      default:
        return null
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800"
      case "negative":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Hashtag Volume</CardTitle>
            <CardDescription>Tracking mentions over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center mb-4">
              <Select value={selectedHashtag} onValueChange={setSelectedHashtag}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select hashtag" />
                </SelectTrigger>
                <SelectContent>
                  {hashtags.map((hashtag) => (
                    <SelectItem key={hashtag} value={hashtag}>
                      #{hashtag}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={timeRange} onValueChange={setTimeRange}>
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
                data={volumeChartData}
                index="date"
                categories={["Volume"]}
                colors={["orange"]}
                showLegend={false}
                showGridLines={false}
                showAnimation
              />
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Platform Distribution</CardTitle>
            <CardDescription>Where your hashtag is being used</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <BarChart
                data={platformData}
                index="name"
                categories={["value"]}
                colors={["blue"]}
                showLegend={false}
                showGridLines={false}
                showAnimation
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Mentions</CardTitle>
          <CardDescription>Latest social media posts with #{selectedHashtag}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredMentions.length > 0 ? (
              filteredMentions.map((mention) => (
                <div key={mention.id} className="border rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        src={mention.profileImage || "/placeholder.svg"}
                        alt={mention.username}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">@{mention.username}</span>
                        {getPlatformIcon(mention.platform)}
                        <span className="text-sm text-muted-foreground">
                          {new Date(mention.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-1">{mention.content}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span>{mention.likes} likes</span>
                        <span>{mention.shares} shares</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${getSentimentColor(mention.sentiment)}`}>
                          {mention.sentiment}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">No mentions found for #{selectedHashtag}</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
