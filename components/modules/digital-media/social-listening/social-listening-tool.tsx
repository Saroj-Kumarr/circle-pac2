"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { HashtagMonitor } from "./hashtag-monitor"
import { SentimentAnalysis } from "./sentiment-analysis"
import { InfluencerMentions } from "./influencer-mentions"
import { socialData } from "./social-data"
import { Plus, RefreshCw } from "lucide-react"

export function SocialListeningTool() {
  const [activeTab, setActiveTab] = useState("hashtags")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [trackedHashtags, setTrackedHashtags] = useState(socialData.trackedHashtags)
  const [newHashtag, setNewHashtag] = useState("")

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1500)
  }

  const addHashtag = () => {
    if (newHashtag && !trackedHashtags.includes(newHashtag)) {
      setTrackedHashtags([...trackedHashtags, newHashtag])
      setNewHashtag("")
    }
  }

  const removeHashtag = (hashtag: string) => {
    setTrackedHashtags(trackedHashtags.filter((tag) => tag !== hashtag))
  }

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)]">
      <div className="p-4 border-b flex justify-between items-center bg-card">
        <div className="flex items-center gap-2">
          <h3 className="font-medium">Social Listening Dashboard</h3>
          <Badge variant="outline" className="ml-2">
            Last updated: {new Date().toLocaleTimeString()}
          </Badge>
        </div>
        <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
          <RefreshCw className={`h-4 w-4 mr-1 ${isRefreshing ? "animate-spin" : ""}`} />
          {isRefreshing ? "Refreshing..." : "Refresh Data"}
        </Button>
      </div>

      <div className="p-4 border-b bg-muted/30">
        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
          <div className="text-sm font-medium">Tracked Hashtags:</div>
          <div className="flex flex-wrap gap-2">
            {trackedHashtags.map((hashtag) => (
              <Badge key={hashtag} variant="secondary" className="px-2 py-1">
                #{hashtag}
                <button
                  className="ml-2 text-muted-foreground hover:text-foreground"
                  onClick={() => removeHashtag(hashtag)}
                >
                  ×
                </button>
              </Badge>
            ))}
            <div className="flex items-center">
              <Input
                value={newHashtag}
                onChange={(e) => setNewHashtag(e.target.value)}
                placeholder="Add hashtag"
                className="h-8 w-32 sm:w-40"
              />
              <Button variant="ghost" size="icon" onClick={addHashtag} className="h-8 w-8">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="hashtags" value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="border-b px-4">
          <TabsList className="mt-2">
            <TabsTrigger value="hashtags">Hashtag Monitor</TabsTrigger>
            <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
            <TabsTrigger value="influencers">Influencer Mentions</TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <TabsContent value="hashtags" className="h-full mt-0">
            <HashtagMonitor hashtags={trackedHashtags} />
          </TabsContent>

          <TabsContent value="sentiment" className="h-full mt-0">
            <SentimentAnalysis />
          </TabsContent>

          <TabsContent value="influencers" className="h-full mt-0">
            <InfluencerMentions />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
