"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Calendar,
  Clock,
  Download,
  Home,
  MapPin,
  RefreshCw,
  Save,
  Search,
  Send,
  User,
  Wifi,
  WifiOff,
} from "lucide-react";
import { canvassingRoutes } from "./canvassing-data";
import { CanvassingMap } from "./canvassing-map";
import { CanvassingResponseForm } from "./canvassing-response-form";

export function CanvassingApp() {
  const [activeTab, setActiveTab] = useState("routes");
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [showResponseForm, setShowResponseForm] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  const handleSelectRoute = (routeId: string) => {
    setSelectedRoute(routeId);
  };

  const handleStartCanvassing = () => {
    // In a real app, this would navigate to the canvassing interface
    setActiveTab("canvass");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Canvassing App</h2>
          <p className="text-muted-foreground">
            Mobile-friendly canvassing tool with route optimization
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center space-x-2">
            <Switch
              id="offline-mode"
              checked={isOfflineMode}
              onCheckedChange={setIsOfflineMode}
            />
            <Label htmlFor="offline-mode" className="flex items-center">
              {isOfflineMode ? (
                <>
                  <WifiOff className="h-4 w-4 mr-1 text-muted-foreground" />
                  <span>Offline Mode</span>
                </>
              ) : (
                <>
                  <Wifi className="h-4 w-4 mr-1 text-muted-foreground" />
                  <span>Online Mode</span>
                </>
              )}
            </Label>
          </div>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Sync Data
          </Button>
        </div>
      </div>

      <Tabs
        defaultValue="routes"
        className="w-full"
        onValueChange={setActiveTab}
      >
        <TabsList className="grid grid-cols-3 w-full md:w-auto">
          <TabsTrigger value="routes">Routes</TabsTrigger>
          <TabsTrigger value="canvass">Canvass</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
        </TabsList>

        <TabsContent value="routes" className="space-y-4 mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Available Routes</CardTitle>
                <CardDescription>
                  Select a route to begin canvassing
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-2 p-6">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search routes..."
                      className="pl-8"
                    />
                  </div>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by ward" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ward1">Ward 1</SelectItem>
                      <SelectItem value="ward2">Ward 2</SelectItem>
                      <SelectItem value="ward3">Ward 3</SelectItem>
                      <SelectItem value="ward4">Ward 4</SelectItem>
                      <SelectItem value="ward5">Ward 5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="max-h-[400px] overflow-y-auto">
                  {canvassingRoutes.map((route) => (
                    <div
                      key={route.id}
                      className={`border-b p-4 cursor-pointer hover:bg-muted/50 ${
                        selectedRoute === route.id ? "bg-muted" : ""
                      }`}
                      onClick={() => handleSelectRoute(route.id)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{route.name}</p>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3 mr-1" />
                            {route.location}
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            route.status === "Not Started"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : route.status === "In Progress"
                              ? "bg-amber-50 text-[#4CAF50] border-amber-200"
                              : "bg-green-50 text-green-700 border-green-200"
                          }
                        >
                          {route.status}
                        </Badge>
                      </div>

                      <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Households</p>
                          <p className="font-medium">{route.households}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Voters</p>
                          <p className="font-medium">{route.voters}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Distance</p>
                          <p className="font-medium">{route.distance}</p>
                        </div>
                      </div>

                      {route.status !== "Not Started" && (
                        <div className="mt-2">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Progress</span>
                            <span>
                              {route.progress}% ({route.completed}/
                              {route.households})
                            </span>
                          </div>
                          <Progress value={route.progress} className="h-2" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t p-4">
                <Button variant="outline" disabled={!selectedRoute}>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
                <Button
                  disabled={!selectedRoute}
                  onClick={handleStartCanvassing}
                >
                  Start Canvassing
                </Button>
              </CardFooter>
            </Card>

            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Route Preview</CardTitle>
                <CardDescription>Map view and details</CardDescription>
              </CardHeader>
              <CardContent>
                {selectedRoute ? (
                  <>
                    <div className="h-[300px] bg-muted rounded-md mb-4">
                      <CanvassingMap />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium">Route Details</h3>
                        <Separator className="my-2" />
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-muted-foreground">Ward</p>
                            <p>Ward 3</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Precinct</p>
                            <p>Precinct 5</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">
                              Estimated Time
                            </p>
                            <p>2.5 hours</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Priority</p>
                            <p>High</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium">Assigned Canvassers</h3>
                        <Separator className="my-2" />
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>JS</AvatarFallback>
                              </Avatar>
                              <div>
                                <p>Jennifer Smith</p>
                                <p className="text-xs text-muted-foreground">
                                  Lead Canvasser
                                </p>
                              </div>
                            </div>
                            <Badge variant="outline">Active</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>JW</AvatarFallback>
                              </Avatar>
                              <div>
                                <p>James Wilson</p>
                                <p className="text-xs text-muted-foreground">
                                  Canvasser
                                </p>
                              </div>
                            </div>
                            <Badge variant="outline">Active</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                    Select a route to view details
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="canvass" className="space-y-4 mt-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Household List</CardTitle>
                <CardDescription>
                  Tap a household to record response
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative p-4">
                  <Search className="absolute left-6 top-6 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search addresses..."
                    className="pl-8"
                  />
                </div>
                <div className="max-h-[500px] overflow-y-auto">
                  {[...Array(10)].map((_, i) => (
                    <div
                      key={i}
                      className="border-b p-4 cursor-pointer hover:bg-muted/50"
                      onClick={() => setShowResponseForm(true)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">
                            123 Main St, Apt {i + 1}
                          </p>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Home className="h-3 w-3 mr-1" />
                            Single Family Home
                          </div>
                        </div>
                        {i % 3 === 0 ? (
                          <Badge
                            variant="outline"
                            className="bg-green-50 text-green-700 border-green-200"
                          >
                            Completed
                          </Badge>
                        ) : i % 3 === 1 ? (
                          <Badge
                            variant="outline"
                            className="bg-red-50 text-red-700 border-red-200"
                          >
                            Not Home
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="bg-blue-50 text-blue-700 border-blue-200"
                          >
                            Pending
                          </Badge>
                        )}
                      </div>

                      <div className="mt-2">
                        <p className="text-sm font-medium">Residents:</p>
                        <div className="space-y-1 mt-1">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center">
                              <User className="h-3 w-3 mr-1 text-muted-foreground" />
                              <span>John Smith</span>
                            </div>
                            {i % 3 === 0 && (
                              <Badge className="text-xs bg-green-50 text-green-700 border-green-200">
                                Supporter
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center">
                              <User className="h-3 w-3 mr-1 text-muted-foreground" />
                              <span>Mary Smith</span>
                            </div>
                            {i % 3 === 0 && (
                              <Badge className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200">
                                Undecided
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>Best time: Evening</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          <span>Last contact: 3 months ago</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              {showResponseForm ? (
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Record Response</CardTitle>
                      <CardDescription>123 Main St, Apt 1</CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowResponseForm(false)}
                    >
                      Back to Map
                    </Button>
                  </div>
                </CardHeader>
              ) : (
                <CardHeader>
                  <CardTitle>Route Navigation</CardTitle>
                  <CardDescription>Follow the suggested route</CardDescription>
                </CardHeader>
              )}
              <CardContent>
                {showResponseForm ? (
                  <CanvassingResponseForm
                    onSubmit={() => setShowResponseForm(false)}
                  />
                ) : (
                  <>
                    <div className="h-[400px] bg-muted rounded-md mb-4">
                      <CanvassingMap interactive />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium">Next Household</h3>
                        <Separator className="my-2" />
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">123 Main St, Apt 2</p>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3 mr-1" />
                              <span>0.1 miles away (2 min walk)</span>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => setShowResponseForm(true)}
                          >
                            Record Response
                          </Button>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium">Route Progress</h3>
                        <Separator className="my-2" />
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Households Visited</span>
                            <span>3 of 25 (12%)</span>
                          </div>
                          <Progress value={12} className="h-2" />
                          <div className="grid grid-cols-3 gap-2 text-center mt-4">
                            <div className="p-2 bg-green-50 rounded-md">
                              <p className="text-lg font-bold text-green-700">
                                2
                              </p>
                              <p className="text-xs text-green-700">
                                Contacted
                              </p>
                            </div>
                            <div className="p-2 bg-red-50 rounded-md">
                              <p className="text-lg font-bold text-red-700">
                                1
                              </p>
                              <p className="text-xs text-red-700">Not Home</p>
                            </div>
                            <div className="p-2 bg-blue-50 rounded-md">
                              <p className="text-lg font-bold text-blue-700">
                                22
                              </p>
                              <p className="text-xs text-blue-700">Remaining</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
              {!showResponseForm && (
                <CardFooter className="flex justify-between border-t p-4">
                  <Button variant="outline">
                    <Save className="mr-2 h-4 w-4" />
                    Save Progress
                  </Button>
                  <Button>
                    <Send className="mr-2 h-4 w-4" />
                    Complete Route
                  </Button>
                </CardFooter>
              )}
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="results" className="space-y-4 mt-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Households Visited
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,245</div>
                <p className="text-xs text-muted-foreground">
                  +156 from last week
                </p>
                <Progress value={75} className="h-2 mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Contact Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68%</div>
                <p className="text-xs text-muted-foreground">
                  +5% from last week
                </p>
                <Progress value={68} className="h-2 mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Support Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42%</div>
                <p className="text-xs text-muted-foreground">
                  +3% from last week
                </p>
                <Progress value={42} className="h-2 mt-2" />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Canvassing Results</CardTitle>
              <CardDescription>
                Detailed breakdown of voter responses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium mb-4">
                    Support Level Breakdown
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {[
                      {
                        label: "Strong Support",
                        value: 28,
                        color: "bg-green-500",
                      },
                      {
                        label: "Leaning Support",
                        value: 14,
                        color: "bg-green-300",
                      },
                      { label: "Undecided", value: 22, color: "bg-yellow-400" },
                      {
                        label: "Leaning Against",
                        value: 18,
                        color: "bg-red-300",
                      },
                      {
                        label: "Strong Against",
                        value: 18,
                        color: "bg-red-500",
                      },
                    ].map((item, i) => (
                      <div key={i} className="flex flex-col items-center">
                        <div className="w-full h-40 flex items-end mb-2">
                          <div
                            className={`w-full ${item.color} rounded-t-md`}
                            style={{ height: `${item.value * 2}%` }}
                          ></div>
                        </div>
                        <div className="text-sm font-medium">{item.label}</div>
                        <div className="text-2xl font-bold">{item.value}%</div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-medium mb-4">
                    Top Issues Mentioned
                  </h3>
                  <div className="space-y-4">
                    {[
                      { issue: "Economy", percentage: 68 },
                      { issue: "Healthcare", percentage: 52 },
                      { issue: "Education", percentage: 47 },
                      { issue: "Environment", percentage: 35 },
                      { issue: "Infrastructure", percentage: 29 },
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex justify-between mb-1">
                          <span>{item.issue}</span>
                          <span>{item.percentage}%</span>
                        </div>
                        <Progress value={item.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t p-4">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export Results
              </Button>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
