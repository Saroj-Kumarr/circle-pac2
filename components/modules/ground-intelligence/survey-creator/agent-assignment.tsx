"use client"

import { useState } from "react"
import { Search, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { Survey, Agent } from "./survey-data"

type AgentAssignmentProps = {
  survey: Survey
  agents: Agent[]
}

export function AgentAssignment({ survey, agents }: AgentAssignmentProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [assignedAgents, setAssignedAgents] = useState<string[]>(survey.assignedAgentIds || [])

  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.region.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const toggleAssignment = (agentId: string) => {
    if (assignedAgents.includes(agentId)) {
      setAssignedAgents(assignedAgents.filter((id) => id !== agentId))
    } else {
      setAssignedAgents([...assignedAgents, agentId])
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Assign Field Agents</CardTitle>
          <CardDescription>Assign field agents to collect data for "{survey.title}"</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative mb-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search agents by name, email, or region..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            {filteredAgents.map((agent) => {
              const isAssigned = assignedAgents.includes(agent.id)
              return (
                <div
                  key={agent.id}
                  className={`flex items-center justify-between rounded-lg border p-3 ${
                    isAssigned ? "border-primary bg-primary/5" : ""
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                      <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{agent.name}</div>
                      <div className="text-sm text-muted-foreground">{agent.email}</div>
                      <div className="mt-1 flex items-center space-x-2">
                        <Badge variant="outline">{agent.region}</Badge>
                        <Badge variant="outline">{agent.activeSurveys} active surveys</Badge>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant={isAssigned ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleAssignment(agent.id)}
                  >
                    {isAssigned ? (
                      <>
                        <X className="mr-1 h-4 w-4" /> Unassign
                      </>
                    ) : (
                      <>
                        <Check className="mr-1 h-4 w-4" /> Assign
                      </>
                    )}
                  </Button>
                </div>
              )
            })}
            {filteredAgents.length === 0 && (
              <div className="flex h-32 items-center justify-center rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground">No agents found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <div className="text-sm text-muted-foreground">{assignedAgents.length} agents assigned to this survey</div>
        <Button>Save Assignments</Button>
      </div>
    </div>
  )
}
