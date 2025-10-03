"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export function LiveCampaignDashboardSection() {
  // Hardcoded data to avoid any potential issues
  const metrics = [
    {
      title: "Total Leads",
      value: "4,582",
      description: "1,245 conversions",
      trend: "+12.5%",
      progressValue: 68,
      progressLabel: "68% conversion rate",
    },
    {
      title: "Active Volunteers",
      value: "763",
      description: "850 total volunteers",
      trend: "+8.3%",
      progressValue: 90,
      progressLabel: "90% active rate",
    },
    {
      title: "Engagement Rate",
      value: "68%",
      description: "Across all channels",
      trend: "+5.2%",
      progressValue: 68,
      progressLabel: "68% of target",
    },
    {
      title: "At-Risk Wards",
      value: "3",
      description: "6 total wards",
      trend: "-2.1%",
      progressValue: 50,
      progressLabel: "50% of wards at risk",
      isNegative: true,
    },
  ]

  const volunteerData = [
    { ward: "Ward 1", name: "Central Ward", coverage: 85, active: 42, total: 50 },
    { ward: "Ward 2", name: "North District", coverage: 78, active: 32, total: 41 },
    { ward: "Ward 3", name: "East County", coverage: 52, active: 28, total: 54 },
  ]

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, i) => (
          <MetricCard
            key={i}
            title={metric.title}
            value={metric.value}
            description={metric.description}
            trend={metric.trend}
            progressValue={metric.progressValue}
            progressLabel={metric.progressLabel}
            isNegative={metric.isNegative}
          />
        ))}
      </div>

      {/* Engagement Analytics */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-md">Channel Engagement Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center bg-muted/30 rounded-md">
            <p className="text-muted-foreground">Channel engagement chart would be displayed here.</p>
          </div>
        </CardContent>
      </Card>

      {/* Volunteer Status */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-md">Volunteer Coverage by Ward</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {volunteerData.map((ward, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{ward.ward}</Badge>
                    <span className="font-medium">{ward.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      {ward.active} / {ward.total} volunteers
                    </span>
                    <Badge variant={ward.coverage > 80 ? "default" : ward.coverage < 60 ? "destructive" : "secondary"}>
                      {ward.coverage}% Coverage
                    </Badge>
                  </div>
                </div>
                <Progress
                  value={ward.coverage}
                  className="h-2"
                  indicatorClassName={ward.coverage > 80 ? "bg-green-600" : ward.coverage < 60 ? "bg-red-600" : ""}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function MetricCard({ title, value, description, trend, progressValue, progressLabel, isNegative = false }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">{title}</span>
            <span
              className={`text-xs ${
                isNegative
                  ? trend.startsWith("+")
                    ? "text-red-600"
                    : "text-green-600"
                  : trend.startsWith("+")
                    ? "text-green-600"
                    : "text-red-600"
              }`}
            >
              {trend}
            </span>
          </div>
          <div className="text-2xl font-bold">{value}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
          <div className="pt-2">
            <Progress value={progressValue} className="h-1" />
            <div className="text-xs text-muted-foreground mt-1">{progressLabel}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
