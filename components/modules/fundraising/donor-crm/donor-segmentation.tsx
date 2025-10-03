"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { donorSegments } from "./donor-data";
import { ChartContainer } from "@/components/ui/chart";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export function DonorSegmentation() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Donor Segments by Value</CardTitle>
          <CardDescription>
            Distribution of total donations across different donor segments
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[400px]">
          <ChartContainer
            config={{
              donors: {
                label: "Number of Donors",
                color: "hsl(var(--chart-1))",
              },
              value: {
                label: "Total Value ($)",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={donorSegments}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  stroke="var(--color-donors)"
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="var(--color-value)"
                />
                <Tooltip
                  formatter={(value, name) => [
                    name === "donors" ? value : `$${value.toLocaleString()}`,
                    name === "donors" ? "Number of Donors" : "Total Value",
                  ]}
                />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="donors"
                  fill="var(--color-donors)"
                  name="Number of Donors"
                />
                <Bar
                  yAxisId="right"
                  dataKey="value"
                  fill="var(--color-value)"
                  name="Total Value ($)"
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Segment Strategies</CardTitle>
            <CardDescription>
              Tailored approaches for each donor segment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Segment</TableHead>
                  <TableHead>Strategy</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="bg-green-100 text-green-800"
                    >
                      Major Donors
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">
                      Personal relationship management, exclusive events,
                      leadership opportunities, and strategic involvement in
                      campaign decisions.
                    </p>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="bg-blue-100 text-blue-800"
                    >
                      Mid-level Donors
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">
                      Cultivation for major giving, special recognition,
                      personalized communication, and targeted event
                      invitations.
                    </p>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="bg-purple-100 text-purple-800"
                    >
                      Small Donors
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">
                      Digital engagement, social media outreach, peer-to-peer
                      fundraising opportunities, and regular impact updates.
                    </p>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="bg-amber-100 text-[#4CAF50]"
                    >
                      First-time Donors
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">
                      Welcome series, immediate impact reporting, second gift
                      campaigns, and volunteer opportunities.
                    </p>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="bg-indigo-100 text-indigo-800"
                    >
                      Recurring Donors
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">
                      Loyalty recognition, upgrade campaigns, insider updates,
                      and special anniversary acknowledgments.
                    </p>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Segment Performance</CardTitle>
            <CardDescription>
              Key metrics for each donor segment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Segment</TableHead>
                  <TableHead>Avg. Gift</TableHead>
                  <TableHead>Retention</TableHead>
                  <TableHead>Growth</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Major Donors</TableCell>
                  <TableCell>$5,000+</TableCell>
                  <TableCell>78%</TableCell>
                  <TableCell>+12%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Mid-level Donors</TableCell>
                  <TableCell>$500-$4,999</TableCell>
                  <TableCell>65%</TableCell>
                  <TableCell>+18%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Small Donors</TableCell>
                  <TableCell>$25-$499</TableCell>
                  <TableCell>42%</TableCell>
                  <TableCell>+25%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>First-time Donors</TableCell>
                  <TableCell>$75 (avg)</TableCell>
                  <TableCell>35%</TableCell>
                  <TableCell>+30%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Recurring Donors</TableCell>
                  <TableCell>$45/mo (avg)</TableCell>
                  <TableCell>85%</TableCell>
                  <TableCell>+15%</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
