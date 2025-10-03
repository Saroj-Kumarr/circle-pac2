"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { callStats, callLogs } from "./dialer-data"
import { BarChart3, Download, RefreshCw, Filter, ArrowUpDown } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CallLogAnalysis() {
  const [selectedCampaign, setSelectedCampaign] = useState("campaign-1")
  const [sortColumn, setSortColumn] = useState("recipient")
  const [sortDirection, setSortDirection] = useState("asc")
  const [activeTab, setActiveTab] = useState("overview")

  // Calculate stats for the selected campaign
  const campaign = callStats.find((c) => c.id === selectedCampaign) || callStats[0]
  const answeredPercent = Math.round((campaign.stats.answered / campaign.stats.total) * 100)
  const voicemailPercent = Math.round((campaign.stats.voicemail / campaign.stats.total) * 100)
  const responsePercent = Math.round((campaign.stats.responses / campaign.stats.total) * 100)

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  // Sort the call logs
  const sortedLogs = [...callLogs].sort((a, b) => {
    if (sortColumn === "recipient") {
      return sortDirection === "asc" ? a.recipient.localeCompare(b.recipient) : b.recipient.localeCompare(a.recipient)
    } else if (sortColumn === "status") {
      return sortDirection === "asc" ? a.status.localeCompare(b.status) : b.status.localeCompare(a.status)
    } else if (sortColumn === "time") {
      return sortDirection === "asc"
        ? new Date(a.time).getTime() - new Date(b.time).getTime()
        : new Date(b.time).getTime() - new Date(a.time).getTime()
    }
    return 0
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-medium">Call Log Analysis</h3>
          <p className="text-sm text-muted-foreground">Monitor call outcomes and responses</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select campaign" />
            </SelectTrigger>
            <SelectContent>
              {callStats.map((campaign) => (
                <SelectItem key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-2 mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Call Details</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Answered Calls</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{answeredPercent}%</div>
                <Progress value={answeredPercent} className="h-2 mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {campaign.stats.answered} of {campaign.stats.total} calls
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Voicemail</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{voicemailPercent}%</div>
                <Progress value={voicemailPercent} className="h-2 mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {campaign.stats.voicemail} of {campaign.stats.total} calls
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Responses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{responsePercent}%</div>
                <Progress value={responsePercent} className="h-2 mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {campaign.stats.responses} of {campaign.stats.total} calls
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Response Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaign.responses.map((response) => (
                  <div key={response.option} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>
                        Option {response.option}: {response.label}
                      </span>
                      <span className="font-medium">
                        {response.count} ({Math.round((response.count / campaign.stats.responses) * 100)}%)
                      </span>
                    </div>
                    <Progress value={(response.count / campaign.stats.responses) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle>Call Details</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-8">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="h-8">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
                <Button variant="outline" size="sm" className="h-8">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("recipient")}>
                      <div className="flex items-center">
                        Recipient
                        {sortColumn === "recipient" && <ArrowUpDown className="ml-2 h-4 w-4" />}
                      </div>
                    </TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("time")}>
                      <div className="flex items-center">
                        Time
                        {sortColumn === "time" && <ArrowUpDown className="ml-2 h-4 w-4" />}
                      </div>
                    </TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("status")}>
                      <div className="flex items-center">
                        Status
                        {sortColumn === "status" && <ArrowUpDown className="ml-2 h-4 w-4" />}
                      </div>
                    </TableHead>
                    <TableHead>Response</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedLogs.map((call) => (
                    <TableRow key={call.id}>
                      <TableCell className="font-medium">{call.recipient}</TableCell>
                      <TableCell>{call.phone}</TableCell>
                      <TableCell>{call.time}</TableCell>
                      <TableCell>{call.duration || "-"}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            call.status === "Answered"
                              ? "success"
                              : call.status === "Voicemail"
                                ? "secondary"
                                : call.status === "Failed"
                                  ? "destructive"
                                  : "outline"
                          }
                        >
                          {call.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{call.response || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
