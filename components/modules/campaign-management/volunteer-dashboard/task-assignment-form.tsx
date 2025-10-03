"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DialogFooter } from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Clock, Search } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { volunteerData } from "./volunteer-data"

interface TaskAssignmentFormProps {
  onSubmit: () => void
}

export function TaskAssignmentForm({ onSubmit }: TaskAssignmentFormProps) {
  const [date, setDate] = useState<Date>()
  const [selectedVolunteers, setSelectedVolunteers] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  // Filter volunteers based on search query
  const filteredVolunteers = volunteerData.filter((volunteer) => {
    const query = searchQuery.toLowerCase()
    return (
      volunteer.name.toLowerCase().includes(query) ||
      volunteer.skills.some((skill) => skill.toLowerCase().includes(query))
    )
  })

  const handleSelectVolunteer = (volunteerId: string, selected: boolean) => {
    if (selected) {
      setSelectedVolunteers([...selectedVolunteers, volunteerId])
    } else {
      setSelectedVolunteers(selectedVolunteers.filter((id) => id !== volunteerId))
    }
  }

  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="task-name">Task Name</Label>
        <Input id="task-name" placeholder="Enter task name" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="task-type">Task Type</Label>
        <Select>
          <SelectTrigger id="task-type">
            <SelectValue placeholder="Select task type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="canvassing">Canvassing</SelectItem>
            <SelectItem value="phone-banking">Phone Banking</SelectItem>
            <SelectItem value="event">Event</SelectItem>
            <SelectItem value="training">Training</SelectItem>
            <SelectItem value="data-entry">Data Entry</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <Label htmlFor="time">Time</Label>
          <div className="relative">
            <Clock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input id="time" type="time" className="pl-8" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" placeholder="Enter location" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" placeholder="Enter task description" />
      </div>

      <div className="space-y-2">
        <Label>Assign Volunteers</Label>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search volunteers by name or skill"
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="border rounded-md h-[200px] overflow-y-auto p-2">
          {filteredVolunteers.length === 0 ? (
            <div className="h-full flex items-center justify-center text-muted-foreground">No volunteers found</div>
          ) : (
            <div className="space-y-2">
              {filteredVolunteers.map((volunteer) => (
                <div key={volunteer.id} className="flex items-center justify-between p-2 hover:bg-muted rounded-md">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={selectedVolunteers.includes(volunteer.id)}
                      onCheckedChange={(checked) => handleSelectVolunteer(volunteer.id, !!checked)}
                    />
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>
                        {volunteer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{volunteer.name}</p>
                      <div className="flex flex-wrap gap-1">
                        {volunteer.skills.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {volunteer.skills.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{volunteer.skills.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant={volunteer.status === "Active" ? "default" : "secondary"}
                    className={
                      volunteer.status === "Active"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-gray-50 text-gray-700 border-gray-200"
                    }
                  >
                    {volunteer.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
        <p className="text-xs text-muted-foreground">{selectedVolunteers.length} volunteers selected</p>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onSubmit}>
          Cancel
        </Button>
        <Button onClick={onSubmit}>Assign Task</Button>
      </DialogFooter>
    </div>
  )
}
