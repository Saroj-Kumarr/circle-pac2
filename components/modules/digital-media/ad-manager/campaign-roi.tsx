"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AdCampaign } from "./ad-data";
import { BarChart, LineChart } from "@tremor/react";
import {
  ArrowUpDown,
  TrendingUp,
  TrendingDown,
  Pause,
  Play,
  Copy,
  Trash2,
} from "lucide-react";

interface CampaignROIProps {
  campaigns: AdCampaign[];
}

export function CampaignROI({ campaigns }: CampaignROIProps) {
  const [timeRange, setTimeRange] = useState("7days");
  const [sortBy, setSortBy] = useState<keyof AdCampaign>("roi");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const handleSort = (column: keyof AdCampaign) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortDirection("desc");
    }
  };

  const sortedCampaigns = [...campaigns].sort((a, b) => {
    if (sortDirection === "asc") {
      return a[sortBy] > b[sortBy] ? 1 : -1;
    } else {
      return a[sortBy] < b[sortBy] ? 1 : -1;
    }
  });

  // Prepare data for ROI chart
  const roiData = [
    { platform: "Facebook", roi: 3.2 },
    { platform: "Google", roi: 2.8 },
    { platform: "Instagram", roi: 3.5 },
    { platform: "LinkedIn", roi: 2.2 },
    { platform: "YouTube", roi: 4.1 },
  ];

  // Prepare data for performance trend chart
  const performanceData = [
    { date: "2023-06-04", impressions: 125000, clicks: 4200, conversions: 210 },
    { date: "2023-06-05", impressions: 132000, clicks: 4500, conversions: 225 },
    { date: "2023-06-06", impressions: 145000, clicks: 4800, conversions: 240 },
    { date: "2023-06-07", impressions: 160000, clicks: 5200, conversions: 260 },
    { date: "2023-06-08", impressions: 175000, clicks: 5600, conversions: 280 },
    { date: "2023-06-09", impressions: 185000, clicks: 6000, conversions: 300 },
    { date: "2023-06-10", impressions: 195000, clicks: 6400, conversions: 320 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "paused":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTrendIcon = (value: number) => {
    if (value >= 3.0) {
      return <TrendingUp className="h-4 w-4 text-green-600" />;
    } else {
      return <TrendingDown className="h-4 w-4 text-[#4CAF50]" />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Campaign ROI by Platform</CardTitle>
            <CardDescription>
              Return on investment across ad platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-end mb-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">7 days</SelectItem>
                  <SelectItem value="30days">30 days</SelectItem>
                  <SelectItem value="90days">90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="h-64">
              <BarChart
                data={roiData}
                index="platform"
                categories={["roi"]}
                colors={["orange"]}
                valueFormatter={(value) => `${value}x`}
                showLegend={false}
                showGridLines={false}
                showAnimation
              />
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Performance Trends</CardTitle>
            <CardDescription>
              Impressions, clicks, and conversions over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-end mb-4">
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Metrics" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Metrics</SelectItem>
                  <SelectItem value="impressions">Impressions</SelectItem>
                  <SelectItem value="clicks">Clicks</SelectItem>
                  <SelectItem value="conversions">Conversions</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="h-64">
              <LineChart
                data={performanceData}
                index="date"
                categories={["impressions", "clicks", "conversions"]}
                colors={["blue", "green", "orange"]}
                showLegend={true}
                showGridLines={false}
                showAnimation
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Campaign Performance</CardTitle>
          <CardDescription>
            Track ROI and key metrics across all ad campaigns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Platform</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="p-0 h-auto font-medium"
                      onClick={() => handleSort("budget")}
                    >
                      Budget
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="p-0 h-auto font-medium"
                      onClick={() => handleSort("spent")}
                    >
                      Spent
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="p-0 h-auto font-medium"
                      onClick={() => handleSort("ctr")}
                    >
                      CTR
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="p-0 h-auto font-medium"
                      onClick={() => handleSort("conversions")}
                    >
                      Conv.
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="p-0 h-auto font-medium"
                      onClick={() => handleSort("roi")}
                    >
                      ROI
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedCampaigns.map((campaign) => (
                  <TableRow key={campaign.id}>
                    <TableCell>
                      <div className="font-medium">{campaign.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {campaign.startDate} to {campaign.endDate}
                      </div>
                    </TableCell>
                    <TableCell>{campaign.platform}</TableCell>
                    <TableCell>${campaign.budget.toLocaleString()}</TableCell>
                    <TableCell>${campaign.spent.toLocaleString()}</TableCell>
                    <TableCell>{campaign.ctr.toFixed(2)}%</TableCell>
                    <TableCell>{campaign.conversions}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(campaign.roi)}
                        <span>{campaign.roi.toFixed(1)}x</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon">
                          {campaign.status === "active" ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Total Spend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$11,000</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-green-600">68%</span> of total budget
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Total Impressions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">965K</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-green-600">+12.5%</span> vs. last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Average CTR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4.53%</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-green-600">+0.8%</span> vs. last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Average ROI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3.2x</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-green-600">+0.3x</span> vs. last period
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
