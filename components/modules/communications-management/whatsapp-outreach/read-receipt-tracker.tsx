"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { campaignMessages } from "./whatsapp-data";
import {
  CheckCheck,
  Clock,
  AlertCircle,
  BarChart3,
  Download,
  RefreshCw,
} from "lucide-react";

export default function ReadReceiptTracker() {
  const [selectedCampaign, setSelectedCampaign] = useState("campaign-1");

  // Calculate stats for the selected campaign
  const campaign =
    campaignMessages.find((c) => c.id === selectedCampaign) ||
    campaignMessages[0];
  const deliveredPercent = Math.round(
    (campaign.stats.delivered / campaign.stats.total) * 100
  );
  const readPercent = Math.round(
    (campaign.stats.read / campaign.stats.total) * 100
  );
  const respondedPercent = Math.round(
    (campaign.stats.responded / campaign.stats.total) * 100
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-medium">Message Delivery Tracking</h3>
          <p className="text-sm text-muted-foreground">
            Monitor read receipts and responses
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select campaign" />
            </SelectTrigger>
            <SelectContent>
              {campaignMessages.map((campaign) => (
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
            <CardTitle className="text-sm font-medium flex items-center">
              <CheckCheck className="h-4 w-4 mr-2 text-green-500" />
              Delivered
            </CardTitle>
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
            <CardTitle className="text-sm font-medium flex items-center">
              <Clock className="h-4 w-4 mr-2 text-blue-500" />
              Read
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{readPercent}%</div>
            <Progress value={readPercent} className="h-2 mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {campaign.stats.read} of {campaign.stats.total} messages
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <AlertCircle className="h-4 w-4 mr-2 text-[#66BB6A]" />
              Responded
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{respondedPercent}%</div>
            <Progress value={respondedPercent} className="h-2 mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {campaign.stats.responded} of {campaign.stats.total} messages
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle>Message Delivery Details</CardTitle>
          <div className="flex items-center gap-2">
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
                <TableHead>Recipient</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Sent</TableHead>
                <TableHead>Delivered</TableHead>
                <TableHead>Read</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaign.messages.map((message) => (
                <TableRow key={message.id}>
                  <TableCell className="font-medium">
                    {message.recipient}
                  </TableCell>
                  <TableCell>{message.phone}</TableCell>
                  <TableCell>{message.sent}</TableCell>
                  <TableCell>{message.delivered}</TableCell>
                  <TableCell>{message.read || "-"}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        message.status === "Read"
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
  );
}
