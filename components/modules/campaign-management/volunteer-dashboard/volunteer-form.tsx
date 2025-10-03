"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { DialogFooter } from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

interface VolunteerFormProps {
  onSubmit: () => void
}

export function VolunteerForm({ onSubmit }: VolunteerFormProps) {
  const [date, setDate] = useState<Date>()

  return (
    <div className="space-y-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="first-name">First name</Label>
          <Input id="first-name" placeholder="Enter first name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="last-name">Last name</Label>
          <Input id="last-name" placeholder="Enter last name" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="Enter email address" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" placeholder="Enter phone number" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input id="address" placeholder="Enter address" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="ward">Ward</Label>
          <Select>
            <SelectTrigger id="ward">
              <SelectValue placeholder="Select ward" />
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
        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Select>
            <SelectTrigger id="role">
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="canvasser">Canvasser</SelectItem>
              <SelectItem value="phone-banker">Phone Banker</SelectItem>
              <SelectItem value="data-entry">Data Entry</SelectItem>
              <SelectItem value="event-coordinator">Event Coordinator</SelectItem>
              <SelectItem value="booth-manager">Booth Manager</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Skills</Label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center space-x-2">
            <Checkbox id="canvassing" />
            <Label htmlFor="canvassing">Canvassing</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="phone-banking" />
            <Label htmlFor="phone-banking">Phone Banking</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="data-entry" />
            <Label htmlFor="data-entry">Data Entry</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="event-planning" />
            <Label htmlFor="event-planning">Event Planning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="social-media" />
            <Label htmlFor="social-media">Social Media</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="graphic-design" />
            <Label htmlFor="graphic-design">Graphic Design</Label>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Availability</Label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center space-x-2">
            <Checkbox id="weekday-morning" />
            <Label htmlFor="weekday-morning">Weekday Mornings</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="weekday-afternoon" />
            <Label htmlFor="weekday-afternoon">Weekday Afternoons</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="weekday-evening" />
            <Label htmlFor="weekday-evening">Weekday Evenings</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="weekend-morning" />
            <Label htmlFor="weekend-morning">Weekend Mornings</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="weekend-afternoon" />
            <Label htmlFor="weekend-afternoon">Weekend Afternoons</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="weekend-evening" />
            <Label htmlFor="weekend-evening">Weekend Evenings</Label>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Start Date</Label>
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
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea id="notes" placeholder="Enter any additional information" />
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onSubmit}>
          Cancel
        </Button>
        <Button onClick={onSubmit}>Add Volunteer</Button>
      </DialogFooter>
    </div>
  )
}
