"use client"

import { Badge } from "@/components/ui/badge"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { VoterPersona } from "./ad-data"
import { Plus, Edit, Copy, Trash2, Users, Target, MessageSquare } from "lucide-react"

interface VoterPersonasProps {
  personas: VoterPersona[]
}

export function VoterPersonas({ personas }: VoterPersonasProps) {
  const [selectedPersona, setSelectedPersona] = useState<VoterPersona | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Voter Personas</h3>
        <Button>
          <Plus className="h-4 w-4 mr-1" />
          Create Persona
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {personas.map((persona) => (
          <Card key={persona.id} className="overflow-hidden">
            <div className="h-40 overflow-hidden">
              <img
                src={persona.image || "/placeholder.svg"}
                alt={persona.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader className="pb-2">
              <CardTitle>{persona.name}</CardTitle>
              <CardDescription>{persona.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium">Demographics:</span>
                  <span className="text-sm text-muted-foreground ml-2">
                    {persona.demographics.ageRange}, {persona.demographics.gender.join(", ")}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium">Top Interests:</span>
                  <span className="text-sm text-muted-foreground ml-2">{persona.interests.slice(0, 3).join(", ")}</span>
                </div>
                <div>
                  <span className="text-sm font-medium">Key Channels:</span>
                  <span className="text-sm text-muted-foreground ml-2">{persona.channels.slice(0, 3).join(", ")}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" onClick={() => setSelectedPersona(persona)}>
                    View Details
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  {selectedPersona && (
                    <div>
                      <DialogHeader>
                        <DialogTitle>{selectedPersona.name}</DialogTitle>
                        <DialogDescription>{selectedPersona.description}</DialogDescription>
                      </DialogHeader>

                      <Tabs defaultValue="overview" className="mt-6">
                        <TabsList>
                          <TabsTrigger value="overview">Overview</TabsTrigger>
                          <TabsTrigger value="demographics">Demographics</TabsTrigger>
                          <TabsTrigger value="interests">Interests & Goals</TabsTrigger>
                          <TabsTrigger value="messaging">Messaging</TabsTrigger>
                        </TabsList>

                        <TabsContent value="overview" className="mt-4">
                          <div className="flex flex-col md:flex-row gap-6">
                            <div className="md:w-1/3">
                              <img
                                src={selectedPersona.image || "/placeholder.svg"}
                                alt={selectedPersona.name}
                                className="w-full h-auto rounded-md"
                              />
                            </div>
                            <div className="md:w-2/3 space-y-4">
                              <div>
                                <h4 className="font-medium mb-2">Summary</h4>
                                <p>{selectedPersona.description}</p>
                              </div>

                              <div>
                                <h4 className="font-medium mb-2">Key Pain Points</h4>
                                <ul className="list-disc pl-5 space-y-1">
                                  {selectedPersona.painPoints.map((point, index) => (
                                    <li key={index}>{point}</li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <h4 className="font-medium mb-2">Best Channels</h4>
                                <div className="flex flex-wrap gap-2">
                                  {selectedPersona.channels.map((channel, index) => (
                                    <Badge key={index} variant="secondary">
                                      {channel}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="demographics" className="mt-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Age & Gender</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2">
                                  <div>
                                    <span className="font-medium">Age Range:</span>
                                    <span className="ml-2">{selectedPersona.demographics.ageRange}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium">Gender:</span>
                                    <span className="ml-2">{selectedPersona.demographics.gender.join(", ")}</span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Location</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2">
                                  {selectedPersona.demographics.location.map((loc, index) => (
                                    <div key={index}>{loc}</div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Income</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div>{selectedPersona.demographics.income}</div>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Education</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2">
                                  {selectedPersona.demographics.education.map((edu, index) => (
                                    <div key={index}>{edu}</div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        <TabsContent value="interests" className="mt-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Interests</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <ul className="list-disc pl-5 space-y-1">
                                  {selectedPersona.interests.map((interest, index) => (
                                    <li key={index}>{interest}</li>
                                  ))}
                                </ul>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Pain Points</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <ul className="list-disc pl-5 space-y-1">
                                  {selectedPersona.painPoints.map((point, index) => (
                                    <li key={index}>{point}</li>
                                  ))}
                                </ul>
                              </CardContent>
                            </Card>

                            <Card className="md:col-span-2">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Goals & Aspirations</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <ul className="list-disc pl-5 space-y-1">
                                  {selectedPersona.goals.map((goal, index) => (
                                    <li key={index}>{goal}</li>
                                  ))}
                                </ul>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        <TabsContent value="messaging" className="mt-4">
                          <div className="space-y-6">
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Key Messages</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <ul className="list-disc pl-5 space-y-3">
                                  <li>Focus on {selectedPersona.painPoints[0].toLowerCase()} solutions</li>
                                  <li>Emphasize your commitment to {selectedPersona.goals[0].toLowerCase()}</li>
                                  <li>Address concerns about {selectedPersona.painPoints[1].toLowerCase()}</li>
                                </ul>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Tone & Style</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  <p>
                                    {selectedPersona.name === "Engaged Parents" &&
                                      "Warm, reassuring, and practical. Use family-oriented language and focus on community values."}
                                    {selectedPersona.name === "Young Professionals" &&
                                      "Direct, data-driven, and forward-thinking. Use modern language and focus on innovation and opportunity."}
                                    {selectedPersona.name === "Senior Voters" &&
                                      "Respectful, clear, and trustworthy. Use straightforward language and focus on stability and security."}
                                  </p>
                                </div>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Channel Strategy</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  <div>
                                    <span className="font-medium">Primary Channels:</span>
                                    <span className="ml-2">{selectedPersona.channels.slice(0, 2).join(", ")}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium">Secondary Channels:</span>
                                    <span className="ml-2">{selectedPersona.channels.slice(2).join(", ")}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium">Best Time to Engage:</span>
                                    <span className="ml-2">
                                      {selectedPersona.name === "Engaged Parents" &&
                                        "Evenings (after 8pm) and weekends"}
                                      {selectedPersona.name === "Young Professionals" &&
                                        "Early mornings (6-8am) and lunch hours (12-1pm)"}
                                      {selectedPersona.name === "Senior Voters" &&
                                        "Mornings (9-11am) and early afternoons (1-3pm)"}
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>
                      </Tabs>

                      <div className="flex justify-end gap-2 mt-6">
                        <Button variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit Persona
                        </Button>
                        <Button>
                          <Target className="h-4 w-4 mr-1" />
                          Create Campaign
                        </Button>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>

              <div className="flex gap-1">
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Copy className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}

        <Card className="border-dashed flex flex-col items-center justify-center p-6 h-full">
          <div className="rounded-full bg-muted w-12 h-12 flex items-center justify-center mb-4">
            <Plus className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="font-medium mb-2">Create New Persona</h3>
          <p className="text-sm text-muted-foreground text-center mb-4">
            Define a new voter segment to target with tailored messaging
          </p>
          <Button>
            <Plus className="h-4 w-4 mr-1" />
            Create Persona
          </Button>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Audience Reach</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1.2M</div>
            <p className="text-sm text-muted-foreground">Potential voters reached</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Targeting Accuracy</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">87%</div>
            <p className="text-sm text-muted-foreground">Match rate with voter database</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Message Effectiveness</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3.2x</div>
            <p className="text-sm text-muted-foreground">Engagement vs. generic messaging</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
