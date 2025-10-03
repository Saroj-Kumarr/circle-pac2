"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, Users, PhoneCall, Pause, Play, Trash2, Edit } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { audioFiles, ivrCampaigns, callLists } from "./dialer-data"

export default function IvrCampaignScheduler() {
  const [campaigns, setCampaigns] = useState(ivrCampaigns)
  const [date, setDate] = useState<Date>()
  const [time, setTime] = useState("09:00")
  const [selectedAudio, setSelectedAudio] = useState("")
  const [selectedCallList, setSelectedCallList] = useState("")
  const [campaignName, setCampaignName] = useState("")
  const [activeTab, setActiveTab] = useState("upcoming")

  const handleStatusChange = (id: string, newStatus: string) => {
    setCampaigns(campaigns.map((campaign) => (campaign.id === id ? { ...campaign, status: newStatus } : campaign)))
  }

  const handleDeleteCampaign = (id: string) => {
    setCampaigns(campaigns.filter((campaign) => campaign.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label htmlFor="campaign-name">Campaign Name</Label>
            <Input
              id="campaign-name"
              placeholder="Enter campaign name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="audio-select">Select Audio Message</Label>
            <Select value={selectedAudio} onValueChange={setSelectedAudio}>
              <SelectTrigger id="audio-select" className="mt-1">
                <SelectValue placeholder="Choose an audio file" />
              </SelectTrigger>
              <SelectContent>
                {audioFiles.map((file) => (
                  <SelectItem key={file.id} value={file.id}>
                    {file.name} ({file.duration})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="call-list-select">Select Call List</Label>
            <Select value={selectedCallList} onValueChange={setSelectedCallList}>
              <SelectTrigger id="call-list-select" className="mt-1">
                <SelectValue placeholder="Choose a call list" />
              </SelectTrigger>
              <SelectContent>
                {callLists.map((list) => (
                  <SelectItem key={list.id} value={list.id}>
                    {list.name} ({list.numbers} numbers)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full mt-1 justify-start text-left font-normal", !date && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label htmlFor="time-input">Start Time</Label>
              <div className="flex items-center mt-1">
                <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                <Input id="time-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="call-rate">Call Rate (calls per hour)</Label>
            <Select defaultValue="60">
              <SelectTrigger id="call-rate" className="mt-1">
                <SelectValue placeholder="Select call rate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 calls/hour</SelectItem>
                <SelectItem value="60">60 calls/hour</SelectItem>
                <SelectItem value="120">120 calls/hour</SelectItem>
                <SelectItem value="240">240 calls/hour</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="retry-attempts">Retry Attempts</Label>
            <Select defaultValue="2">
              <SelectTrigger id="retry-attempts" className="mt-1">
                <SelectValue placeholder="Select retry attempts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">No retries</SelectItem>
                <SelectItem value="1">1 retry</SelectItem>
                <SelectItem value="2">2 retries</SelectItem>
                <SelectItem value="3">3 retries</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2 mt-2">
            <Checkbox id="test-call" />
            <Label htmlFor="test-call" className="text-sm">
              Make test call before campaign
            </Label>
          </div>

          <Button className="w-full mt-2" disabled={!campaignName || !selectedAudio || !selectedCallList || !date}>
            <PhoneCall className="mr-2 h-4 w-4" />
            Schedule Campaign
          </Button>
        </div>
      </div>

      <div>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign Name</TableHead>
                  <TableHead className="hidden md:table-cell">Audio</TableHead>
                  <TableHead>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>Recipients</span>
                    </div>
                  </TableHead>
                  <TableHead className="hidden md:table-cell">Schedule</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns
                  .filter((c) => c.status === "Scheduled")
                  .map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.audio}</TableCell>
                      <TableCell>{campaign.recipients}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.schedule}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{campaign.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" onClick={() => handleStatusChange(campaign.id, "Active")}>
                            <Play className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteCampaign(campaign.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign Name</TableHead>
                  <TableHead className="hidden md:table-cell">Audio</TableHead>
                  <TableHead>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>Progress</span>
                    </div>
                  </TableHead>
                  <TableHead className="hidden md:table-cell">Started</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns
                  .filter((c) => c.status === "Active")
                  .map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.audio}</TableCell>
                      <TableCell>{campaign.progress}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.started}</TableCell>
                      <TableCell>
                        <Badge variant="success">{campaign.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" onClick={() => handleStatusChange(campaign.id, "Paused")}>
                            <Pause className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign Name</TableHead>
                  <TableHead className="hidden md:table-cell">Audio</TableHead>
                  <TableHead>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>Completed</span>
                    </div>
                  </TableHead>
                  <TableHead className="hidden md:table-cell">End Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns
                  .filter((c) => c.status === "Completed" || c.status === "Paused")
                  .map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.audio}</TableCell>
                      <TableCell>{campaign.completed || "0%"}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.endDate || "-"}</TableCell>
                      <TableCell>
                        <Badge variant={campaign.status === "Completed" ? "secondary" : "outline"}>
                          {campaign.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {campaign.status === "Paused" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleStatusChange(campaign.id, "Active")}
                            >
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteCampaign(campaign.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
