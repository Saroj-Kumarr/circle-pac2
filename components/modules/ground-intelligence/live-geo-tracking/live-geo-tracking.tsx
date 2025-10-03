"use client"

import { useState } from "react"
import { MapPin, Users, Clock, RefreshCw, Eye, EyeOff, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { CanvasserMap } from "./canvasser-map"
import { GeoFenceEditor } from "./geo-fence-editor"
import { VisitHistory } from "./visit-history"
import { canvassers, geofences } from "./geo-tracking-data"

export function LiveGeoTracking() {
  const [activeTab, setActiveTab] = useState("live-map")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [refreshInterval, setRefreshInterval] = useState(30)
  const [showOffline, setShowOffline] = useState(true)
  const [mapType, setMapType] = useState("satellite")

  const filteredCanvassers =
    selectedRegion === "all" ? canvassers : canvassers.filter((c) => c.region === selectedRegion)

  const onlineCanvassers = filteredCanvassers.filter((c) => c.status === "online")
  const displayedCanvassers = showOffline ? filteredCanvassers : onlineCanvassers

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Live Geo-tracking</h2>
          <p className="text-sm text-muted-foreground">Track field agents, manage geo-fences, and view visit history</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <RefreshCw className="h-4 w-4" />
            <span>Auto-refresh: {refreshInterval}s</span>
          </div>
          <Slider
            value={[refreshInterval]}
            min={5}
            max={60}
            step={5}
            onValueChange={(value) => setRefreshInterval(value[0])}
            className="w-32"
          />
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" /> Refresh Now
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        <div className="md:col-span-3">
          <Card className="h-[600px]">
            <CardHeader className="p-4 pb-0">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Field Agent Tracking</CardTitle>
                  <CardDescription>Real-time location of all field agents</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setMapType(mapType === "satellite" ? "street" : "satellite")}
                  >
                    <Layers className="mr-2 h-4 w-4" />
                    {mapType === "satellite" ? "Satellite" : "Street"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowOffline(!showOffline)}>
                    {showOffline ? (
                      <>
                        <EyeOff className="mr-2 h-4 w-4" />
                        Hide Offline
                      </>
                    ) : (
                      <>
                        <Eye className="mr-2 h-4 w-4" />
                        Show Offline
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0 pt-4">
              <CanvasserMap canvassers={displayedCanvassers} geofences={geofences} mapType={mapType} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="p-4 pb-0">
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Region</Label>
                  <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      <SelectItem value="North Delhi">North Delhi</SelectItem>
                      <SelectItem value="South Delhi">South Delhi</SelectItem>
                      <SelectItem value="East Delhi">East Delhi</SelectItem>
                      <SelectItem value="West Delhi">West Delhi</SelectItem>
                      <SelectItem value="Central Delhi">Central Delhi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Survey</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Select survey" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Surveys</SelectItem>
                      <SelectItem value="survey1">Voter Preference Survey</SelectItem>
                      <SelectItem value="survey2">Campaign Event Feedback</SelectItem>
                      <SelectItem value="survey3">Booth Performance Survey</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Time Period</Label>
                  <Select defaultValue="today">
                    <SelectTrigger>
                      <SelectValue placeholder="Select time period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="yesterday">Yesterday</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-0">
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="mr-2 h-5 w-5 text-muted-foreground" />
                    <span>Total Agents</span>
                  </div>
                  <span className="font-medium">{filteredCanvassers.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5 text-green-500" />
                    <span>Online</span>
                  </div>
                  <span className="font-medium">{onlineCanvassers.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5 text-gray-400" />
                    <span>Offline</span>
                  </div>
                  <span className="font-medium">{filteredCanvassers.length - onlineCanvassers.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="mr-2 h-5 w-5 text-muted-foreground" />
                    <span>Active Geo-fences</span>
                  </div>
                  <span className="font-medium">{geofences.length}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Tabs defaultValue="live-map" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 md:w-auto">
          <TabsTrigger value="live-map">Live Map</TabsTrigger>
          <TabsTrigger value="geo-fences">Geo-fences</TabsTrigger>
          <TabsTrigger value="visit-history">Visit History</TabsTrigger>
        </TabsList>
        <TabsContent value="live-map" className="mt-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {displayedCanvassers.slice(0, 6).map((canvasser) => (
              <Card key={canvasser.id}>
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <img
                          src={canvasser.avatar || "/placeholder.svg"}
                          alt={canvasser.name}
                          className="h-10 w-10 rounded-full"
                        />
                        <span
                          className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${
                            canvasser.status === "online" ? "bg-green-500" : "bg-gray-400"
                          }`}
                        />
                      </div>
                      <div>
                        <CardTitle className="text-base">{canvasser.name}</CardTitle>
                        <CardDescription>{canvasser.region}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={canvasser.status === "online" ? "default" : "outline"}>
                      {canvasser.status === "online" ? "Online" : "Offline"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Last Updated</span>
                      <span>{canvasser.lastUpdated}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Current Location</span>
                      <span>{canvasser.currentLocation}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Battery</span>
                      <span>{canvasser.battery}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Surveys Completed</span>
                      <span>{canvasser.surveysCompleted} today</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="geo-fences" className="mt-6">
          <GeoFenceEditor geofences={geofences} />
        </TabsContent>
        <TabsContent value="visit-history" className="mt-6">
          <VisitHistory />
        </TabsContent>
      </Tabs>
    </div>
  )
}
