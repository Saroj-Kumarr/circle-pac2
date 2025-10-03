"use client"

import { useState } from "react"
import { Search, Filter, Download, FileText, Calendar, ChevronDown, ChevronUp, Eye, BarChart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { reports } from "./field-reporting-data"

export function DailyReports() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("all")
  const [selectedDate, setSelectedDate] = useState("all")
  const [expandedReports, setExpandedReports] = useState<string[]>([])

  const filteredReports = reports.filter(
    (report) =>
      (selectedAgent === "all" || report.agentId === selectedAgent) &&
      (selectedDate === "all" || report.date === selectedDate) &&
      (report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.agentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.summary.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const toggleExpand = (reportId: string) => {
    if (expandedReports.includes(reportId)) {
      setExpandedReports(expandedReports.filter((id) => id !== reportId))
    } else {
      setExpandedReports([...expandedReports, reportId])
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Daily Field Reports</h3>
          <p className="text-sm text-muted-foreground">Comprehensive daily reports from field agents</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <BarChart className="mr-2 h-4 w-4" /> Analytics
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" /> Export Reports
          </Button>
        </div>
      </div>

      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-x-4 md:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reports..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <Select value={selectedAgent} onValueChange={setSelectedAgent}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select agent" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Agents</SelectItem>
              <SelectItem value="agent1">Rahul Sharma</SelectItem>
              <SelectItem value="agent2">Priya Patel</SelectItem>
              <SelectItem value="agent3">Amit Kumar</SelectItem>
              <SelectItem value="agent4">Neha Singh</SelectItem>
              <SelectItem value="agent5">Vikram Malhotra</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDate} onValueChange={setSelectedDate}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="2023-10-25">Today (Oct 25)</SelectItem>
              <SelectItem value="2023-10-24">Yesterday (Oct 24)</SelectItem>
              <SelectItem value="2023-10-23">Oct 23, 2023</SelectItem>
              <SelectItem value="2023-10-22">Oct 22, 2023</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredReports.map((report) => {
          const isExpanded = expandedReports.includes(report.id)
          return (
            <Card key={report.id}>
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Avatar>
                      <AvatarImage src={report.agentAvatar || "/placeholder.svg"} alt={report.agentName} />
                      <AvatarFallback>{report.agentName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">{report.title}</CardTitle>
                      <CardDescription>
                        {report.agentName} • {report.region}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">
                      <Calendar className="mr-1 h-3 w-3" />
                      {report.date}
                    </Badge>
                    <Button variant="ghost" size="icon" onClick={() => toggleExpand(report.id)}>
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="space-y-4">
                  <p className="text-sm">{report.summary}</p>

                  {isExpanded && (
                    <div className="space-y-4">
                      <div className="rounded-md border p-3">
                        <h4 className="mb-2 text-sm font-medium">Key Metrics</h4>
                        <div className="grid gap-4 md:grid-cols-3">
                          <div>
                            <div className="mb-1 flex items-center justify-between text-sm">
                              <span>Surveys Completed</span>
                              <span className="font-medium">
                                {report.metrics.surveysCompleted}/{report.metrics.surveysTarget}
                              </span>
                            </div>
                            <Progress
                              value={(report.metrics.surveysCompleted / report.metrics.surveysTarget) * 100}
                              className="h-2"
                            />
                          </div>
                          <div>
                            <div className="mb-1 flex items-center justify-between text-sm">
                              <span>Voter Contacts</span>
                              <span className="font-medium">
                                {report.metrics.voterContacts}/{report.metrics.voterContactsTarget}
                              </span>
                            </div>
                            <Progress
                              value={(report.metrics.voterContacts / report.metrics.voterContactsTarget) * 100}
                              className="h-2"
                            />
                          </div>
                          <div>
                            <div className="mb-1 flex items-center justify-between text-sm">
                              <span>Areas Covered</span>
                              <span className="font-medium">
                                {report.metrics.areasCovered}/{report.metrics.areasTarget}
                              </span>
                            </div>
                            <Progress
                              value={(report.metrics.areasCovered / report.metrics.areasTarget) * 100}
                              className="h-2"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-2 text-sm font-medium">Detailed Report</h4>
                        <div className="rounded-md border p-3 text-sm">
                          {report.details.map((detail, index) => (
                            <div key={index} className="mb-3 last:mb-0">
                              <h5 className="font-medium">{detail.title}</h5>
                              <p className="text-muted-foreground">{detail.content}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-2 text-sm font-medium">Challenges & Recommendations</h4>
                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="rounded-md border p-3 text-sm">
                            <h5 className="mb-1 font-medium">Challenges Faced</h5>
                            <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                              {report.challenges.map((challenge, index) => (
                                <li key={index}>{challenge}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-md border p-3 text-sm">
                            <h5 className="mb-1 font-medium">Recommendations</h5>
                            <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                              {report.recommendations.map((recommendation, index) => (
                                <li key={index}>{recommendation}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          <FileText className="mr-2 h-4 w-4" /> View Full Report
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" /> View Attachments
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
