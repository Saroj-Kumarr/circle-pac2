"use client"

import { useState } from "react"
import { Search, Download, Filter, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { visitHistory } from "./geo-tracking-data"

export function VisitHistory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("all")
  const [selectedDate, setSelectedDate] = useState("all")

  const filteredHistory = visitHistory.filter(
    (visit) =>
      (selectedAgent === "all" || visit.agentId === selectedAgent) &&
      (selectedDate === "all" || visit.date === selectedDate) &&
      (visit.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        visit.agentName.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Visit History</h3>
          <p className="text-sm text-muted-foreground">Track and analyze field agent visits</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" /> Export History
        </Button>
      </div>

      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-x-4 md:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by location or agent..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <Select value={selectedAgent} onValueChange={setSelectedAgent}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select agent" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Agents</SelectItem>
              <SelectItem value="agent1">Rahul Sharma</SelectItem>
              <SelectItem value="agent2">Priya Patel</SelectItem>
              <SelectItem value="agent3">Amit Kumar</SelectItem>
              <SelectItem value="agent4">Neha Singh</SelectItem>
              <SelectItem value="agent5">Vikram Malhotra</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDate} onValueChange={setSelectedDate}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="2023-10-25">Today (Oct 25)</SelectItem>
              <SelectItem value="2023-10-24">Yesterday (Oct 24)</SelectItem>
              <SelectItem value="2023-10-23">Oct 23, 2023</SelectItem>
              <SelectItem value="2023-10-22">Oct 22, 2023</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="timeline">
        <TabsList>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="table">Table View</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>
        <TabsContent value="timeline" className="mt-6">
          <div className="space-y-8">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((visit, index) => (
                <div key={visit.id} className="relative pl-8">
                  {index < filteredHistory.length - 1 && (
                    <div className="absolute left-3.5 top-3 h-full w-px bg-border" />
                  )}
                  <div className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border bg-background">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="font-medium">{visit.location}</div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="mr-1 h-4 w-4" />
                        {visit.time}
                      </div>
                    </div>
                    <div className="mb-2 flex items-center space-x-2">
                      <img
                        src={visit.agentAvatar || "/placeholder.svg"}
                        alt={visit.agentName}
                        className="h-6 w-6 rounded-full"
                      />
                      <span className="text-sm">{visit.agentName}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">{visit.description}</div>
                    {visit.photos && visit.photos.length > 0 && (
                      <div className="mt-3 flex space-x-2">
                        {visit.photos.map((photo, i) => (
                          <img
                            key={i}
                            src={photo || "/placeholder.svg"}
                            alt={`Photo ${i + 1}`}
                            className="h-16 w-16 rounded-md object-cover"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="flex h-32 items-center justify-center rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground">No visit history found</p>
              </div>
            )}
          </div>
        </TabsContent>
        <TabsContent value="table" className="mt-6">
          <div className="rounded-md border">
            <div className="grid grid-cols-6 border-b bg-muted/50 px-4 py-2 text-sm font-medium">
              <div>Date & Time</div>
              <div>Agent</div>
              <div className="col-span-2">Location</div>
              <div>Duration</div>
              <div>Status</div>
            </div>
            {filteredHistory.map((visit) => (
              <div key={visit.id} className="grid grid-cols-6 items-center border-b px-4 py-3 last:border-0">
                <div className="text-sm">
                  <div>{visit.date}</div>
                  <div className="text-muted-foreground">{visit.time}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <img
                    src={visit.agentAvatar || "/placeholder.svg"}
                    alt={visit.agentName}
                    className="h-6 w-6 rounded-full"
                  />
                  <span className="text-sm">{visit.agentName}</span>
                </div>
                <div className="col-span-2">{visit.location}</div>
                <div>{visit.duration}</div>
                <div>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${visit.status === "completed" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}`}
                  >
                    {visit.status.charAt(0).toUpperCase() + visit.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="map" className="mt-6">
          <div className="h-[400px] rounded-lg border bg-muted/20">
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <MapPin className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  In a real implementation, this would show an interactive map with visit locations.
                </p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
