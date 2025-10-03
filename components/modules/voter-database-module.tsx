"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  ChevronDown,
  Download,
  Filter,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Tag,
  Upload,
  Search,
} from "lucide-react";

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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusIndicator } from "@/components/status-indicator";

// Sample voter data
const voters = [
  {
    id: "VOT-1001",
    name: "John Smith",
    age: 42,
    gender: "Male",
    address: "123 Main St, Springfield",
    phone: "555-123-4567",
    email: "john.smith@example.com",
    ward: "Ward 5",
    booth: "Booth 12",
    tags: ["Supporter", "Volunteer"],
    status: "active",
    lastContact: "2023-04-15",
  },
  {
    id: "VOT-1002",
    name: "Mary Johnson",
    age: 38,
    gender: "Female",
    address: "456 Oak Ave, Springfield",
    phone: "555-987-6543",
    email: "mary.johnson@example.com",
    ward: "Ward 3",
    booth: "Booth 8",
    tags: ["Undecided"],
    status: "inactive",
    lastContact: "2023-03-22",
  },
  {
    id: "VOT-1003",
    name: "Robert Williams",
    age: 56,
    gender: "Male",
    address: "789 Pine St, Springfield",
    phone: "555-456-7890",
    email: "robert.williams@example.com",
    ward: "Ward 2",
    booth: "Booth 5",
    tags: ["Supporter", "Donor"],
    status: "active",
    lastContact: "2023-04-10",
  },
  {
    id: "VOT-1004",
    name: "Jennifer Brown",
    age: 29,
    gender: "Female",
    address: "321 Elm St, Springfield",
    phone: "555-789-0123",
    email: "jennifer.brown@example.com",
    ward: "Ward 1",
    booth: "Booth 3",
    tags: ["Volunteer", "Canvasser"],
    status: "active",
    lastContact: "2023-04-18",
  },
  {
    id: "VOT-1005",
    name: "Michael Davis",
    age: 45,
    gender: "Male",
    address: "654 Maple Ave, Springfield",
    phone: "555-321-6547",
    email: "michael.davis@example.com",
    ward: "Ward 4",
    booth: "Booth 10",
    tags: ["Opponent"],
    status: "inactive",
    lastContact: "2023-02-05",
  },
  {
    id: "VOT-1006",
    name: "Sarah Miller",
    age: 33,
    gender: "Female",
    address: "987 Cedar Rd, Springfield",
    phone: "555-654-3210",
    email: "sarah.miller@example.com",
    ward: "Ward 2",
    booth: "Booth 6",
    tags: ["Undecided", "Potential Donor"],
    status: "active",
    lastContact: "2023-04-02",
  },
  {
    id: "VOT-1007",
    name: "David Wilson",
    age: 51,
    gender: "Male",
    address: "159 Birch Ln, Springfield",
    phone: "555-258-3694",
    email: "david.wilson@example.com",
    ward: "Ward 5",
    booth: "Booth 13",
    tags: ["Supporter"],
    status: "active",
    lastContact: "2023-04-12",
  },
];

// Duplicate detection data
const duplicates = [
  {
    id: "DUP-001",
    records: ["VOT-1008", "VOT-1025"],
    confidence: 95,
    fields: ["name", "address", "phone"],
    status: "pending",
  },
  {
    id: "DUP-002",
    records: ["VOT-1012", "VOT-1045"],
    confidence: 87,
    fields: ["name", "email"],
    status: "pending",
  },
  {
    id: "DUP-003",
    records: ["VOT-1033", "VOT-1078"],
    confidence: 72,
    fields: ["name", "address"],
    status: "pending",
  },
];

export function VoterDatabaseModule() {
  const [activeTab, setActiveTab] = useState("voters");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Filter voters based on search query and selected tags
  const filteredVoters = voters.filter((voter) => {
    const matchesSearch =
      voter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      voter.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      voter.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => voter.tags.includes(tag));

    return matchesSearch && matchesTags;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Voter Database Management
          </h1>
          <p className="text-muted-foreground">
            Manage voter records, detect duplicates, and organize with tags
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Upload Voter List
          </Button>
        </div>
      </div>

      <Alert
        variant="default"
        className="bg-amber-50 text-[#4CAF50] border-amber-200"
      >
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Attention Required</AlertTitle>
        <AlertDescription>
          3 potential duplicate records have been detected. Please review them
          in the Deduplication tab.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Total Voters</CardTitle>
            <CardDescription>All registered voters in database</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12,458</div>
            <p className="text-xs text-muted-foreground mt-1">+124 this week</p>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span>Data completion</span>
                <span>78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Tagged Voters</CardTitle>
            <CardDescription>Voters with at least one tag</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8,945</div>
            <p className="text-xs text-muted-foreground mt-1">71.8% of total</p>
            <div className="flex flex-wrap gap-1 mt-4">
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200"
              >
                Supporter (4,256)
              </Badge>
              <Badge
                variant="outline"
                className="bg-yellow-50 text-yellow-700 border-yellow-200"
              >
                Undecided (2,845)
              </Badge>
              <Badge
                variant="outline"
                className="bg-orange-50 text-[#388E3C] border-orange-200"
              >
                Volunteer (892)
              </Badge>
              <Badge
                variant="outline"
                className="bg-red-50 text-red-700 border-red-200"
              >
                Opponent (952)
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Data Quality</CardTitle>
            <CardDescription>Database health metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Duplicates</span>
              <StatusIndicator status="warning" text="3 found" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Missing Phone</span>
              <StatusIndicator status="error" text="842 records" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Missing Email</span>
              <StatusIndicator status="warning" text="1,245 records" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Untagged</span>
              <StatusIndicator status="success" text="28.2%" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs
        defaultValue="voters"
        className="w-full"
        onValueChange={setActiveTab}
      >
        <TabsList className="grid w-full md:w-auto grid-cols-3">
          <TabsTrigger value="voters">Voter List</TabsTrigger>
          <TabsTrigger value="deduplication">Deduplication</TabsTrigger>
          <TabsTrigger value="tags">Tag Management</TabsTrigger>
        </TabsList>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between my-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={
                activeTab === "voters"
                  ? "Search voters..."
                  : activeTab === "deduplication"
                  ? "Search duplicates..."
                  : "Search tags..."
              }
              className="pl-8 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Check className="mr-2 h-4 w-4" />
                  Active voters
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Check className="mr-2 h-4 w-4" />
                  Inactive voters
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Check className="mr-2 h-4 w-4" />
                  With phone number
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Check className="mr-2 h-4 w-4" />
                  With email
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by tag" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="supporter">Supporter</SelectItem>
                <SelectItem value="volunteer">Volunteer</SelectItem>
                <SelectItem value="donor">Donor</SelectItem>
                <SelectItem value="undecided">Undecided</SelectItem>
                <SelectItem value="opponent">Opponent</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedTags([]);
              }}
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>

        <TabsContent value="voters" className="mt-0">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Ward/Booth</TableHead>
                    <TableHead>Tags</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVoters.map((voter) => (
                    <TableRow key={voter.id}>
                      <TableCell className="font-medium">{voter.id}</TableCell>
                      <TableCell>
                        <div>{voter.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {voter.age} yrs, {voter.gender}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs">{voter.phone}</div>
                        <div className="text-xs text-muted-foreground">
                          {voter.email}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>{voter.ward}</div>
                        <div className="text-xs text-muted-foreground">
                          {voter.booth}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {voter.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className={
                                tag === "Supporter"
                                  ? "bg-green-50 text-green-700 border-green-200"
                                  : tag === "Volunteer"
                                  ? "bg-orange-50 text-[#388E3C] border-orange-200"
                                  : tag === "Undecided"
                                  ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                  : tag === "Opponent"
                                  ? "bg-red-50 text-red-700 border-red-200"
                                  : tag === "Donor"
                                  ? "bg-purple-50 text-purple-700 border-purple-200"
                                  : "bg-gray-50 text-gray-700 border-gray-200"
                              }
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusIndicator
                          status={
                            voter.status === "active" ? "success" : "warning"
                          }
                          text={
                            voter.status === "active" ? "Active" : "Inactive"
                          }
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View details</DropdownMenuItem>
                            <DropdownMenuItem>Edit voter</DropdownMenuItem>
                            <DropdownMenuItem>Manage tags</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              Delete record
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex items-center justify-between border-t px-6 py-4">
              <div className="text-sm text-muted-foreground">
                Showing <strong>{filteredVoters.length}</strong> of{" "}
                <strong>{voters.length}</strong> voters
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="deduplication" className="mt-0">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">ID</TableHead>
                    <TableHead>Records</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Matching Fields</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {duplicates.map((duplicate) => (
                    <TableRow key={duplicate.id}>
                      <TableCell className="font-medium">
                        {duplicate.id}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          {duplicate.records.map((record) => (
                            <Badge key={record} variant="outline">
                              {record}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            duplicate.confidence > 90
                              ? "bg-red-50 text-red-700 border-red-200"
                              : duplicate.confidence > 80
                              ? "bg-amber-50 text-[#4CAF50] border-amber-200"
                              : "bg-yellow-50 text-yellow-700 border-yellow-200"
                          }
                        >
                          {duplicate.confidence}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {duplicate.fields.map((field) => (
                            <Badge key={field} variant="outline">
                              {field}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusIndicator
                          status={
                            duplicate.status === "pending"
                              ? "warning"
                              : "success"
                          }
                          text={
                            duplicate.status === "pending"
                              ? "Pending"
                              : "Resolved"
                          }
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm">
                            Compare
                          </Button>
                          <Button size="sm">Merge</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex items-center justify-between border-t px-6 py-4">
              <div className="text-sm text-muted-foreground">
                Showing <strong>{duplicates.length}</strong> potential
                duplicates
              </div>
              <Button variant="outline" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Scan for duplicates
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="tags" className="mt-0">
          <Card>
            <CardHeader>
              <CardTitle>Tag Management</CardTitle>
              <CardDescription>
                Create and manage tags to categorize voters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="flex items-center gap-2 p-2 border rounded-md bg-green-50 border-green-200">
                  <Tag className="h-4 w-4 text-green-700" />
                  <span className="text-sm font-medium text-green-700">
                    Supporter
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-800"
                  >
                    4,256
                  </Badge>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded-md bg-yellow-50 border-yellow-200">
                  <Tag className="h-4 w-4 text-yellow-700" />
                  <span className="text-sm font-medium text-yellow-700">
                    Undecided
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-yellow-100 text-yellow-800"
                  >
                    2,845
                  </Badge>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded-md bg-orange-50 border-orange-200">
                  <Tag className="h-4 w-4 text-[#388E3C]" />
                  <span className="text-sm font-medium text-[#388E3C]">
                    Volunteer
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-orange-100 text-orange-800"
                  >
                    892
                  </Badge>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded-md bg-red-50 border-red-200">
                  <Tag className="h-4 w-4 text-red-700" />
                  <span className="text-sm font-medium text-red-700">
                    Opponent
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-red-100 text-red-800"
                  >
                    952
                  </Badge>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded-md bg-purple-50 border-purple-200">
                  <Tag className="h-4 w-4 text-purple-700" />
                  <span className="text-sm font-medium text-purple-700">
                    Donor
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-purple-100 text-purple-800"
                  >
                    623
                  </Badge>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded-md bg-gray-50 border-gray-200">
                  <Tag className="h-4 w-4 text-gray-700" />
                  <span className="text-sm font-medium text-gray-700">
                    Canvasser
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-gray-100 text-gray-800"
                  >
                    178
                  </Badge>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Tag
                </Button>
              </div>

              <div className="space-y-4">
                <div className="grid gap-2">
                  <h3 className="text-sm font-medium">Bulk Tag Operations</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Apply Tags</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid gap-2">
                            <label className="text-sm">Select Tag</label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a tag" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="supporter">
                                  Supporter
                                </SelectItem>
                                <SelectItem value="undecided">
                                  Undecided
                                </SelectItem>
                                <SelectItem value="volunteer">
                                  Volunteer
                                </SelectItem>
                                <SelectItem value="opponent">
                                  Opponent
                                </SelectItem>
                                <SelectItem value="donor">Donor</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <label className="text-sm">Filter Criteria</label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select criteria" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="ward">By Ward</SelectItem>
                                <SelectItem value="booth">By Booth</SelectItem>
                                <SelectItem value="age">
                                  By Age Range
                                </SelectItem>
                                <SelectItem value="gender">
                                  By Gender
                                </SelectItem>
                                <SelectItem value="contact">
                                  Has Contact Info
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <Button className="w-full">
                            Apply Tag to Matching Voters
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Remove Tags</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid gap-2">
                            <label className="text-sm">Select Tag</label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a tag" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="supporter">
                                  Supporter
                                </SelectItem>
                                <SelectItem value="undecided">
                                  Undecided
                                </SelectItem>
                                <SelectItem value="volunteer">
                                  Volunteer
                                </SelectItem>
                                <SelectItem value="opponent">
                                  Opponent
                                </SelectItem>
                                <SelectItem value="donor">Donor</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <label className="text-sm">Filter Criteria</label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select criteria" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">
                                  All Tagged Voters
                                </SelectItem>
                                <SelectItem value="ward">By Ward</SelectItem>
                                <SelectItem value="booth">By Booth</SelectItem>
                                <SelectItem value="inactive">
                                  Inactive Voters
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <Button variant="outline" className="w-full">
                            Remove Tag from Matching Voters
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
