"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { donorLifecycleData } from "./donor-data"
import { ChartContainer } from "@/components/ui/chart"
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from "recharts"

export function DonorLifecycle() {
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Donor Lifecycle Stages</CardTitle>
            <CardDescription>Distribution of donors across different lifecycle stages</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer
              config={{
                prospect: {
                  label: "Prospect",
                  color: "hsl(var(--chart-1))",
                },
                firstTime: {
                  label: "First-time",
                  color: "hsl(var(--chart-2))",
                },
                repeat: {
                  label: "Repeat",
                  color: "hsl(var(--chart-3))",
                },
                regular: {
                  label: "Regular",
                  color: "hsl(var(--chart-4))",
                },
                major: {
                  label: "Major",
                  color: "hsl(var(--chart-5))",
                },
              }}
              className="h-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donorLifecycleData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {donorLifecycleData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`var(--color-${entry.id})`} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} donors`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lifecycle Management</CardTitle>
            <CardDescription>Strategies for moving donors through the lifecycle</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold">Prospect to First-time</h3>
                <p className="text-sm text-muted-foreground">
                  Targeted outreach campaigns, social media engagement, and event invitations.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">First-time to Repeat</h3>
                <p className="text-sm text-muted-foreground">
                  Personalized thank-you messages, impact reports, and small-scale event invitations.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Repeat to Regular</h3>
                <p className="text-sm text-muted-foreground">
                  Monthly giving programs, donor newsletters, and exclusive content access.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Regular to Major</h3>
                <p className="text-sm text-muted-foreground">
                  One-on-one meetings, special recognition, and leadership opportunities.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Donor Retention Strategies</CardTitle>
          <CardDescription>Key approaches to maintain and grow donor relationships</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <h3 className="font-semibold">Communication</h3>
              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                <li>Regular updates on campaign progress</li>
                <li>Personalized thank-you messages</li>
                <li>Impact stories showing donation results</li>
                <li>Exclusive insider updates</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Recognition</h3>
              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                <li>Donor recognition events</li>
                <li>Tiered recognition programs</li>
                <li>Public acknowledgment (with permission)</li>
                <li>Personalized milestone celebrations</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Engagement</h3>
              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                <li>Volunteer opportunities</li>
                <li>Advisory roles for major donors</li>
                <li>Exclusive events and briefings</li>
                <li>Surveys and feedback opportunities</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
