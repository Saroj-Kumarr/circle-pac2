"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, Users, Send, Pause, Play, Trash2, Edit } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SAMPLE_TEMPLATES } from "./messaging-data"

const SAMPLE_CAMPAIGNS = [
  {
    id: "1",
    name: "Weekly Newsletter",
    template: "Newsletter Template",
    audience: "All Subscribers",
    recipients: 1250,
    schedule: "Every Monday at 9:00 AM",
    nextSend: "May 8, 2023",
    status: "Active",
  },
  {
    id: "2",
    name: "Fundraising Drive",
    template: "Donation Request",
    audience: "Previous Donors",
    recipients: 450,
    schedule: "May 15, 2023 at 10:00 AM",
    nextSend: "May 15, 2023",
    status: "Scheduled",
  },
  {
    id: "3",
    name: "Event Reminder",
    template: "Event Reminder",
    audience: "Event Registrants",
    recipients: 320,
    schedule: "1 day before event at 6:00 PM",
    nextSend: "May 5, 2023",
    status: "Active",
  },
  {
    id: "4",
    name: "Volunteer Recruitment",
    template: "Volunteer Request",
    audience: "Potential Volunteers",
    recipients: 780,
    schedule: "May 3, 2023 at 2:00 PM",
    nextSend: "May 3, 2023",
    status: "Paused",
  },
]

const AUDIENCE_SEGMENTS = [
  { id: "all", name: "All Subscribers", count: 1250 },
  { id: "donors", name: "Previous Donors", count: 450 },
  { id: "volunteers", name: "Volunteers", count: 85 },
  { id: "event", name: "Event Registrants", count: 320 },
  { id: "district5", name: "District 5 Voters", count: 780 },
  { id: "inactive", name: "Inactive Subscribers", count: 230 },
]

export default function CampaignScheduler() {
  const [campaigns, setCampaigns] = useState(SAMPLE_CAMPAIGNS)
  const [date, setDate] = useState<Date>()
  const [time, setTime] = useState("09:00")
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [selectedAudience, setSelectedAudience] = useState("")
  const [campaignName, setCampaignName] = useState("")
  const [repeatOption, setRepeatOption] = useState("once")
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
            <Label htmlFor="template-select">Select Template</Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger id="template-select" className="mt-1">
                <SelectValue placeholder="Choose a template" />
              </SelectTrigger>
              <SelectContent>
                {SAMPLE_TEMPLATES.map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name} ({template.type})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="audience-select">Select Audience</Label>
            <Select value={selectedAudience} onValueChange={setSelectedAudience}>
              <SelectTrigger id="audience-select" className="mt-1">
                <SelectValue placeholder="Choose an audience segment" />
              </SelectTrigger>
              <SelectContent>
                {AUDIENCE_SEGMENTS.map((segment) => (
                  <SelectItem key={segment.id} value={segment.id}>
                    {segment.name} ({segment.count})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label>Schedule Type</Label>
            <div className="grid grid-cols-3 gap-2 mt-1">
              <Button
                variant={repeatOption === "once" ? "default" : "outline"}
                className="w-full"
                onClick={() => setRepeatOption("once")}
              >
                One Time
              </Button>
              <Button
                variant={repeatOption === "recurring" ? "default" : "outline"}
                className="w-full"
                onClick={() => setRepeatOption("recurring")}
              >
                Recurring
              </Button>
              <Button
                variant={repeatOption === "triggered" ? "default" : "outline"}
                className="w-full"
                onClick={() => setRepeatOption("triggered")}
              >
                Triggered
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Date</Label>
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
              <Label htmlFor="time-input">Time</Label>
              <div className="flex items-center mt-1">
                <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                <Input id="time-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            </div>
          </div>

          {repeatOption === "recurring" && (
            <div>
              <Label htmlFor="repeat-select">Repeat Frequency</Label>
              <Select defaultValue="weekly">
                <SelectTrigger id="repeat-select" className="mt-1">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="biweekly">Bi-weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {repeatOption === "triggered" && (
            <div>
              <Label htmlFor="trigger-select">Trigger Event</Label>
              <Select defaultValue="signup">
                <SelectTrigger id="trigger-select" className="mt-1">
                  <SelectValue placeholder="Select trigger" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="signup">New Signup</SelectItem>
                  <SelectItem value="donation">Donation Received</SelectItem>
                  <SelectItem value="event">Event Registration</SelectItem>
                  <SelectItem value="birthday">Birthday</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex items-center space-x-2 mt-2">
            <Checkbox id="test-mode" />
            <Label htmlFor="test-mode" className="text-sm">
              Send test message before campaign
            </Label>
          </div>

          <Button className="w-full mt-2" disabled={!campaignName || !selectedTemplate || !selectedAudience || !date}>
            <Send className="mr-2 h-4 w-4" />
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
                  <TableHead className="hidden md:table-cell">Template</TableHead>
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
                      <TableCell className="hidden md:table-cell">{campaign.template}</TableCell>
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
                  <TableHead className="hidden md:table-cell">Template</TableHead>
                  <TableHead>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>Recipients</span>
                    </div>
                  </TableHead>
                  <TableHead className="hidden md:table-cell">Next Send</TableHead>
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
                      <TableCell className="hidden md:table-cell">{campaign.template}</TableCell>
                      <TableCell>{campaign.recipients}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.nextSend}</TableCell>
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
                  <TableHead className="hidden md:table-cell">Template</TableHead>
                  <TableHead>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>Recipients</span>
                    </div>
                  </TableHead>
                  <TableHead className="hidden md:table-cell">Sent Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns
                  .filter((c) => c.status === "Paused")
                  .map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.template}</TableCell>
                      <TableCell>{campaign.recipients}</TableCell>
                      <TableCell className="hidden md:table-cell">{campaign.nextSend}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{campaign.status}</Badge>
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
        </Tabs>
      </div>
    </div>
  )
}
