"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileDown, Printer, Share2 } from "lucide-react"
import { useAnalyticsStore } from "../data/analytics-store"
import { generatePDFReport } from "@/lib/data-export"

export function ReportGenerator() {
  const [reportType, setReportType] = useState<string>("summary")
  const [selectedSections, setSelectedSections] = useState<string[]>(["engagement", "leads", "volunteers", "sentiment"])
  const [reportFormat, setReportFormat] = useState<string>("pdf")

  const { exportEngagementData, exportLeadGenData, exportVolunteerStatusData, exportAllData } = useAnalyticsStore()

  const handleSectionToggle = (section: string) => {
    if (selectedSections.includes(section)) {
      setSelectedSections(selectedSections.filter((s) => s !== section))
    } else {
      setSelectedSections([...selectedSections, section])
    }
  }

  const handleGenerateReport = () => {
    if (reportFormat === "pdf") {
      generatePDFReport("analytics-dashboard", `campaign-analytics-${reportType}-report.pdf`)
    } else if (reportFormat === "csv") {
      exportAllData()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate Reports</CardTitle>
        <CardDescription>Create and export analytics reports</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="quick" className="space-y-4">
          <TabsList>
            <TabsTrigger value="quick">Quick Export</TabsTrigger>
            <TabsTrigger value="custom">Custom Report</TabsTrigger>
          </TabsList>

          <TabsContent value="quick" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" onClick={exportEngagementData} className="justify-start">
                <FileDown className="mr-2 h-4 w-4" />
                Export Engagement Data
              </Button>
              <Button variant="outline" onClick={exportLeadGenData} className="justify-start">
                <FileDown className="mr-2 h-4 w-4" />
                Export Lead Generation Data
              </Button>
              <Button variant="outline" onClick={exportVolunteerStatusData} className="justify-start">
                <FileDown className="mr-2 h-4 w-4" />
                Export Volunteer Status
              </Button>
              <Button variant="outline" onClick={exportAllData} className="justify-start">
                <FileDown className="mr-2 h-4 w-4" />
                Export All Data (JSON)
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="custom" className="space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger id="report-type">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="summary">Summary Report</SelectItem>
                    <SelectItem value="detailed">Detailed Report</SelectItem>
                    <SelectItem value="executive">Executive Dashboard</SelectItem>
                    <SelectItem value="performance">Performance Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Include Sections</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="engagement"
                      checked={selectedSections.includes("engagement")}
                      onCheckedChange={() => handleSectionToggle("engagement")}
                    />
                    <Label htmlFor="engagement">Engagement Analytics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="leads"
                      checked={selectedSections.includes("leads")}
                      onCheckedChange={() => handleSectionToggle("leads")}
                    />
                    <Label htmlFor="leads">Lead Generation</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="volunteers"
                      checked={selectedSections.includes("volunteers")}
                      onCheckedChange={() => handleSectionToggle("volunteers")}
                    />
                    <Label htmlFor="volunteers">Volunteer Status</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sentiment"
                      checked={selectedSections.includes("sentiment")}
                      onCheckedChange={() => handleSectionToggle("sentiment")}
                    />
                    <Label htmlFor="sentiment">Sentiment Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="booth"
                      checked={selectedSections.includes("booth")}
                      onCheckedChange={() => handleSectionToggle("booth")}
                    />
                    <Label htmlFor="booth">Booth Analytics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="budget"
                      checked={selectedSections.includes("budget")}
                      onCheckedChange={() => handleSectionToggle("budget")}
                    />
                    <Label htmlFor="budget">Budget Allocation</Label>
                  </div>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="report-format">Report Format</Label>
                <Select value={reportFormat} onValueChange={setReportFormat}>
                  <SelectTrigger id="report-format">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="csv">CSV Spreadsheet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </div>
        <Button onClick={handleGenerateReport}>Generate Report</Button>
      </CardFooter>
    </Card>
  )
}
