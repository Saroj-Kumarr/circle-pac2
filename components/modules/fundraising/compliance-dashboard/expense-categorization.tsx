"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { expenseCategories, uncategorizedExpenses } from "./compliance-data"
import { ChartContainer } from "@/components/ui/chart"
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from "recharts"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ExpenseCategorization() {
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#FF6B6B", "#4CAF50"]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Expense Categories</CardTitle>
            <CardDescription>Distribution of expenses across different categories</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer
              config={{
                advertising: {
                  label: "Advertising",
                  color: "hsl(var(--chart-1))",
                },
                events: {
                  label: "Events",
                  color: "hsl(var(--chart-2))",
                },
                office: {
                  label: "Office",
                  color: "hsl(var(--chart-3))",
                },
                travel: {
                  label: "Travel",
                  color: "hsl(var(--chart-4))",
                },
                staff: {
                  label: "Staff",
                  color: "hsl(var(--chart-5))",
                },
                consulting: {
                  label: "Consulting",
                  color: "hsl(var(--chart-6))",
                },
                other: {
                  label: "Other",
                  color: "hsl(var(--chart-7))",
                },
              }}
              className="h-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseCategories}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {expenseCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`var(--color-${entry.id})`} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Amount"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Compliance Rules</CardTitle>
            <CardDescription>Regulatory requirements for each expense category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold">Advertising</h3>
                <p className="text-sm text-muted-foreground">
                  Must include "Paid for by" disclaimer. Requires approval for amounts over $5,000.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Events</h3>
                <p className="text-sm text-muted-foreground">
                  Detailed attendee lists required. In-kind contributions must be reported separately.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Staff</h3>
                <p className="text-sm text-muted-foreground">
                  Payroll taxes must be properly withheld. Volunteer stipends have different reporting requirements.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Consulting</h3>
                <p className="text-sm text-muted-foreground">
                  Contracts required for all services. Detailed invoices must specify services rendered.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Uncategorized Expenses</CardTitle>
          <CardDescription>Expenses that need categorization for compliance reporting</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Suggested Category</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {uncategorizedExpenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell className="font-medium">{expense.id}</TableCell>
                  <TableCell>{expense.description}</TableCell>
                  <TableCell>${expense.amount.toLocaleString()}</TableCell>
                  <TableCell>{expense.date}</TableCell>
                  <TableCell>{expense.vendor}</TableCell>
                  <TableCell>
                    <Select defaultValue={expense.suggestedCategory}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="advertising">Advertising</SelectItem>
                        <SelectItem value="events">Events</SelectItem>
                        <SelectItem value="office">Office</SelectItem>
                        <SelectItem value="travel">Travel</SelectItem>
                        <SelectItem value="staff">Staff</SelectItem>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Button size="sm">Categorize</Button>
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
