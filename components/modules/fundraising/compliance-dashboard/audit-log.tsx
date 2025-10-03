"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { auditLogEntries } from "./compliance-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Download, Filter, Search } from "lucide-react";

export function AuditLog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [timeRange, setTimeRange] = useState("all");

  // Filter audit log entries based on search query, action filter, and time range
  const filteredEntries = auditLogEntries.filter((entry) => {
    const matchesSearch =
      entry.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction =
      actionFilter === "all" || entry.action === actionFilter;

    if (timeRange === "all") return matchesSearch && matchesAction;

    const entryDate = new Date(entry.timestamp);
    const now = new Date();

    switch (timeRange) {
      case "day":
        const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        return matchesSearch && matchesAction && entryDate >= dayAgo;
      case "week":
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return matchesSearch && matchesAction && entryDate >= weekAgo;
      case "month":
        const monthAgo = new Date(
          now.getFullYear(),
          now.getMonth() - 1,
          now.getDate()
        );
        return matchesSearch && matchesAction && entryDate >= monthAgo;
      default:
        return matchesSearch && matchesAction;
    }
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Audit Log</CardTitle>
          <CardDescription>
            Complete record of all system actions for compliance tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col space-y-2 md:flex-row md:items-center md:justify-between md:space-y-0">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search audit log..."
                    className="pl-8 md:w-[300px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Filter by action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="create">Create</SelectItem>
                    <SelectItem value="update">Update</SelectItem>
                    <SelectItem value="delete">Delete</SelectItem>
                    <SelectItem value="export">Export</SelectItem>
                    <SelectItem value="import">Import</SelectItem>
                    <SelectItem value="login">Login</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-[180px]">
                    <Calendar className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Time range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="day">Past 24 Hours</SelectItem>
                    <SelectItem value="week">Past Week</SelectItem>
                    <SelectItem value="month">Past Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export Log
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="font-medium">
                      {entry.timestamp}
                    </TableCell>
                    <TableCell>{entry.user}</TableCell>
                    <TableCell>{entry.ipAddress}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getActionClass(entry.action)}
                      >
                        {entry.action}
                      </Badge>
                    </TableCell>
                    <TableCell>{entry.description}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          entry.status === "success" ? "success" : "destructive"
                        }
                      >
                        {entry.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Compliance Safeguards</CardTitle>
            <CardDescription>
              System controls to ensure regulatory compliance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold">Two-Factor Authentication</h3>
                <p className="text-sm text-muted-foreground">
                  Required for all users with financial access permissions.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Role-Based Access Control</h3>
                <p className="text-sm text-muted-foreground">
                  Strict permission controls for sensitive financial operations.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Change Tracking</h3>
                <p className="text-sm text-muted-foreground">
                  All modifications to financial records are logged with user
                  details.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Data Retention</h3>
                <p className="text-sm text-muted-foreground">
                  Audit logs are retained for 7 years to meet regulatory
                  requirements.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Alerts</CardTitle>
            <CardDescription>
              Recent system notifications about potential compliance issues
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="warning">Warning</Badge>
                  <h3 className="font-semibold">Large Donation Alert</h3>
                </div>
                <p className="mt-2 text-sm">
                  Donation of $5,000 from John Smith requires additional
                  verification.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  2023-05-22 14:32:15
                </p>
              </div>
              <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="destructive">Critical</Badge>
                  <h3 className="font-semibold">Filing Deadline Approaching</h3>
                </div>
                <p className="mt-2 text-sm">
                  Quarterly FEC report due in 3 days. Required data not yet
                  compiled.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  2023-05-21 09:15:42
                </p>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="default">Info</Badge>
                  <h3 className="font-semibold">Expense Categorization</h3>
                </div>
                <p className="mt-2 text-sm">
                  5 new expenses need categorization before monthly report
                  generation.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  2023-05-20 16:48:33
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function getActionClass(action: string): string {
  switch (action) {
    case "create":
      return "bg-green-100 text-green-800 hover:bg-green-200";
    case "update":
      return "bg-blue-100 text-blue-800 hover:bg-blue-200";
    case "delete":
      return "bg-red-100 text-red-800 hover:bg-red-200";
    case "export":
      return "bg-purple-100 text-purple-800 hover:bg-purple-200";
    case "import":
      return "bg-amber-100 text-[#4CAF50] hover:bg-amber-200";
    case "login":
      return "bg-indigo-100 text-indigo-800 hover:bg-indigo-200";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-200";
  }
}
