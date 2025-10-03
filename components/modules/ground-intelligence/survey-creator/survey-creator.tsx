"use client"

import { useState } from "react"
import { Plus, Edit, Trash2, Users, Download, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { FormBuilder } from "./form-builder"
import { AgentAssignment } from "./agent-assignment"
import { SurveyExport } from "./survey-export"
import { surveys, agents } from "./survey-data"

export function SurveyCreator() {
  const [activeSurvey, setActiveSurvey] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("my-surveys")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Survey Creator</h2>
          <p className="text-sm text-muted-foreground">
            Build custom surveys, assign to field agents, and collect data
          </p>
        </div>
        <Button onClick={() => setActiveSurvey("new")}>
          <Plus className="mr-2 h-4 w-4" /> Create Survey
        </Button>
      </div>

      {activeSurvey ? (
        activeSurvey === "new" ? (
          <FormBuilder onCancel={() => setActiveSurvey(null)} />
        ) : (
          <Tabs defaultValue="edit" className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:w-auto">
              <TabsTrigger value="edit">Edit Survey</TabsTrigger>
              <TabsTrigger value="assign">Assign Agents</TabsTrigger>
              <TabsTrigger value="export">Export Data</TabsTrigger>
            </TabsList>
            <TabsContent value="edit" className="mt-6">
              <FormBuilder survey={surveys.find((s) => s.id === activeSurvey)} onCancel={() => setActiveSurvey(null)} />
            </TabsContent>
            <TabsContent value="assign" className="mt-6">
              <AgentAssignment survey={surveys.find((s) => s.id === activeSurvey)!} agents={agents} />
            </TabsContent>
            <TabsContent value="export" className="mt-6">
              <SurveyExport survey={surveys.find((s) => s.id === activeSurvey)!} />
            </TabsContent>
          </Tabs>
        )
      ) : (
        <Tabs defaultValue="my-surveys" value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="my-surveys">My Surveys</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>
          <TabsContent value="my-surveys" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {surveys.map((survey) => (
                <Card key={survey.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle>{survey.title}</CardTitle>
                      <Badge variant={survey.status === "active" ? "default" : "outline"}>{survey.status}</Badge>
                    </div>
                    <CardDescription className="line-clamp-2">{survey.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="mr-1 h-4 w-4" />
                      <span>{survey.assignedAgents} agents assigned</span>
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      <span>Created: {survey.createdAt}</span>
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      <span>Responses: {survey.responses}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between pt-3">
                    <Button variant="outline" size="sm" onClick={() => setActiveSurvey(survey.id)}>
                      <Edit className="mr-2 h-4 w-4" /> Edit
                    </Button>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="templates" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Voter Preference Survey</CardTitle>
                  <CardDescription>Basic template for collecting voter preferences and issues</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="outline" onClick={() => setActiveSurvey("new")}>
                    Use Template
                  </Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Booth Feedback</CardTitle>
                  <CardDescription>Template for collecting feedback at polling booths</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="outline" onClick={() => setActiveSurvey("new")}>
                    Use Template
                  </Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Event Feedback</CardTitle>
                  <CardDescription>Template for collecting feedback after campaign events</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="outline" onClick={() => setActiveSurvey("new")}>
                    Use Template
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
