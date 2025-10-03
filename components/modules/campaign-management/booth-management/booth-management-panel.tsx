"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowUpDown, Download, Filter, MapPin, Plus, Search, TrendingUp, UserPlus } from "lucide-react"
import { boothData } from "./booth-data"

export function BoothManagementPanel() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedWard, setSelectedWard] = useState("all")

  // Filter booths based on search term and selected ward
  const filteredBooths = boothData.filter((booth) => {
    const matchesSearch =
      booth.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booth.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booth.inCharge.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesWard = selectedWard === "all" || booth.ward === selectedWard

    return matchesSearch && matchesWard
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Booth Management</h2>
          <p className="text-muted-foreground">Assign booth in-charges and track performance</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Booth
          </Button>
        </div>
      </div>

      <Tabs defaultValue="booths" className="w-full">
        <TabsList className="grid grid-cols-3 w-full md:w-auto">
          <TabsTrigger value="booths">Booths</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="booths" className="mt-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search booths..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedWard} onValueChange={setSelectedWard}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by ward" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Wards</SelectItem>
                <SelectItem value="Ward 1">Ward 1</SelectItem>
                <SelectItem value="Ward 2">Ward 2</SelectItem>
                <SelectItem value="Ward 3">Ward 3</SelectItem>
                <SelectItem value="Ward 4">Ward 4</SelectItem>
                <SelectItem value="Ward 5">Ward 5</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="w-full md:w-auto">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Booth ID</TableHead>
                  <TableHead>Booth Name</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Ward</TableHead>
                  <TableHead>In-Charge</TableHead>
                  <TableHead>Volunteers</TableHead>
                  <TableHead>Coverage</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooths.map((booth) => (
                  <TableRow key={booth.id}>
                    <TableCell className="font-medium">{booth.id}</TableCell>
                    <TableCell>{booth.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                        <span>{booth.location}</span>
                      </div>
                    </TableCell>
                    <TableCell>{booth.ward}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={booth.inChargeAvatar || "/placeholder.svg"} alt={booth.inCharge} />
                          <AvatarFallback>{booth.inCharge.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{booth.inCharge}</span>
                      </div>
                    </TableCell>
                    <TableCell>{booth.volunteers}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={booth.coverage} className="h-2 w-16" />
                        <span className="text-sm">{booth.coverage}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        Manage
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Booths</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{boothData.length}</div>
                <p className="text-xs text-muted-foreground">
                  Across {new Set(boothData.map((b) => b.ward)).size} wards
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Assigned In-Charges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {boothData.filter((b) => b.inCharge !== "Unassigned").length}/{boothData.length}
                </div>
                <p className="text-xs text-muted-foreground">
                  {Math.round((boothData.filter((b) => b.inCharge !== "Unassigned").length / boothData.length) * 100)}%
                  coverage
                </p>
                <Progress
                  value={(boothData.filter((b) => b.inCharge !== "Unassigned").length / boothData.length) * 100}
                  className="h-2 mt-2"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Volunteers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{boothData.reduce((sum, booth) => sum + booth.volunteers, 0)}</div>
                <p className="text-xs text-muted-foreground">
                  {Math.round(boothData.reduce((sum, booth) => sum + booth.volunteers, 0) / boothData.length)} per booth
                  avg.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Average Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(boothData.reduce((sum, booth) => sum + booth.coverage, 0) / boothData.length)}%
                </div>
                <p className="text-xs text-muted-foreground">
                  {boothData.filter((b) => b.coverage > 80).length} booths above 80%
                </p>
                <Progress
                  value={boothData.reduce((sum, booth) => sum + booth.coverage, 0) / boothData.length}
                  className="h-2 mt-2"
                />
              </CardContent>
            </Card>
          </div>

          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Performance Tracking</CardTitle>
                <CardDescription>Monitor booth activity and voter engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full bg-muted/20 rounded-md flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-muted-foreground">Performance tracking chart</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Booths</CardTitle>
                <CardDescription>Based on voter coverage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {boothData
                    .sort((a, b) => b.coverage - a.coverage)
                    .slice(0, 5)
                    .map((booth, index) => (
                      <div key={booth.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                            <span className="text-xs font-bold">{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium">{booth.name}</p>
                            <p className="text-xs text-muted-foreground">{booth.ward}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={booth.coverage} className="h-2 w-16" />
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            {booth.coverage}%
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Booths Needing Attention</CardTitle>
                <CardDescription>Less than 60% coverage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {boothData
                    .filter((booth) => booth.coverage < 60)
                    .sort((a, b) => a.coverage - b.coverage)
                    .slice(0, 5)
                    .map((booth) => (
                      <div key={booth.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                            <span className="text-xs font-bold text-red-600">{booth.coverage}%</span>
                          </div>
                          <div>
                            <p className="font-medium">{booth.name}</p>
                            <p className="text-xs text-muted-foreground">{booth.ward}</p>
                          </div>
                        </div>
                        <Button size="sm">
                          <UserPlus className="mr-2 h-3.5 w-3.5" />
                          Assign
                        </Button>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Booth Comparison</CardTitle>
              <CardDescription>Compare performance metrics across booths</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[180px]">Booth Name</TableHead>
                      <TableHead>
                        <div className="flex items-center gap-1">
                          <span>Coverage</span>
                          <ArrowUpDown className="h-3.5 w-3.5" />
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-1">
                          <span>Volunteers</span>
                          <ArrowUpDown className="h-3.5 w-3.5" />
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-1">
                          <span>Voters Reached</span>
                          <ArrowUpDown className="h-3.5 w-3.5" />
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-1">
                          <span>Conversion Rate</span>
                          <ArrowUpDown className="h-3.5 w-3.5" />
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-1">
                          <span>Efficiency</span>
                          <ArrowUpDown className="h-3.5 w-3.5" />
                        </div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {boothData
                      .sort((a, b) => b.coverage - a.coverage)
                      .slice(0, 10)
                      .map((booth) => (
                        <TableRow key={booth.id}>
                          <TableCell className="font-medium">
                            <div>
                              <p>{booth.name}</p>
                              <p className="text-xs text-muted-foreground">{booth.ward}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={booth.coverage} className="h-2 w-16" />
                              <span>{booth.coverage}%</span>
                            </div>
                          </TableCell>
                          <TableCell>{booth.volunteers}</TableCell>
                          <TableCell>{booth.votersReached}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={booth.conversionRate} className="h-2 w-16" />
                              <span>{booth.conversionRate}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                booth.efficiency >= 80
                                  ? "bg-green-50 text-green-700 border-green-200"
                                  : booth.efficiency >= 60
                                    ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                    : "bg-red-50 text-red-700 border-red-200"
                              }
                            >
                              {booth.efficiency}%
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Previous</Button>
              <Button variant="outline">Next</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
