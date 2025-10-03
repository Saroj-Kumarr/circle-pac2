"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Download, RefreshCw, Filter, ArrowUpDown } from "lucide-react"
import { deliveryStats, messageDeliveries } from "./messaging-data"

export default function DeliveryTracking() {
  const [selectedCampaign, setSelectedCampaign] = useState("campaign-1")
  const [sortColumn, setSortColumn] = useState("recipient")
  const [sortDirection, setSortDirection] = useState("asc")

  // Calculate stats for the selected campaign
  const campaign = deliveryStats.find((c) => c.id === selectedCampaign) || deliveryStats[0]
  const deliveredPercent = Math.round((campaign.stats.delivered / campaign.stats.total) * 100)
  const openedPercent = Math.round((campaign.stats.opened / campaign.stats.total) * 100)
  const clickedPercent = Math.round((campaign.stats.clicked / campaign.stats.total) * 100)

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  // Sort the message deliveries
  const sortedDeliveries = [...messageDeliveries].sort((a, b) => {
    if (sortColumn === "recipient") {
      return sortDirection === "asc" ? a.recipient.localeCompare(b.recipient) : b.recipient.localeCompare(a.recipient)
    } else if (sortColumn === "status") {
      return sortDirection === "asc" ? a.status.localeCompare(b.status) : b.status.localeCompare(a.status)
    } else if (sortColumn === "sent") {
      return sortDirection === "asc"
        ? new Date(a.sent).getTime() - new Date(b.sent).getTime()
        : new Date(b.sent).getTime() - new Date(a.sent).getTime()
    }
    return 0
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-medium">Message Delivery Tracking</h3>
          <p className="text-sm text-muted-foreground">Monitor delivery, opens, and clicks</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select campaign" />
            </SelectTrigger>
            <SelectContent>
              {deliveryStats.map((campaign) => (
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

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Delivered</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{deliveredPercent}%</div>
            <Progress value={deliveredPercent} className="h-2 mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {campaign.stats.delivered} of {campaign.stats.total} messages
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Opened</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openedPercent}%</div>
            <Progress value={openedPercent} className="h-2 mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {campaign.stats.opened} of {campaign.stats.total} messages
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Clicked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clickedPercent}%</div>
            <Progress value={clickedPercent} className="h-2 mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {campaign.stats.clicked} of {campaign.stats.total} messages
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle>Message Delivery Details</CardTitle>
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
                <TableHead>Email/Phone</TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort("sent")}>
                  <div className="flex items-center">
                    Sent
                    {sortColumn === "sent" && <ArrowUpDown className="ml-2 h-4 w-4" />}
                  </div>
                </TableHead>
                <TableHead>Delivered</TableHead>
                <TableHead>Opened</TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort("status")}>
                  <div className="flex items-center">
                    Status
                    {sortColumn === "status" && <ArrowUpDown className="ml-2 h-4 w-4" />}
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedDeliveries.map((message) => (
                <TableRow key={message.id}>
                  <TableCell className="font-medium">{message.recipient}</TableCell>
                  <TableCell>{message.contact}</TableCell>
                  <TableCell>{message.sent}</TableCell>
                  <TableCell>{message.delivered || "-"}</TableCell>
                  <TableCell>{message.opened || "-"}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        message.status === "Opened"
                          ? "success"
                          : message.status === "Delivered"
                            ? "secondary"
                            : message.status === "Failed"
                              ? "destructive"
                              : "outline"
                      }
                    >
                      {message.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
