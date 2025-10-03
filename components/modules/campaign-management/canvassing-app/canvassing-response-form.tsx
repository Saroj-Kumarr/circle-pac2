"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { supportLevels, keyIssues } from "./canvassing-data"

interface CanvassingResponseFormProps {
  onSubmit: () => void
}

export function CanvassingResponseForm({ onSubmit }: CanvassingResponseFormProps) {
  const [residents, setResidents] = useState([
    { id: "1", name: "John Smith", selected: true },
    { id: "2", name: "Mary Smith", selected: true },
  ])

  const [supportLevel, setSupportLevel] = useState("")
  const [selectedIssues, setSelectedIssues] = useState<string[]>([])
  const [notes, setNotes] = useState("")
  const [willVolunteer, setWillVolunteer] = useState(false)
  const [willDonate, setWillDonate] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save the data
    console.log({
      residents: residents.filter((r) => r.selected),
      supportLevel,
      selectedIssues,
      notes,
      willVolunteer,
      willDonate,
    })
    onSubmit()
  }

  const toggleResident = (id: string) => {
    setResidents(
      residents.map((resident) => (resident.id === id ? { ...resident, selected: !resident.selected } : resident)),
    )
  }

  const toggleIssue = (issue: string) => {
    setSelectedIssues(
      selectedIssues.includes(issue) ? selectedIssues.filter((i) => i !== issue) : [...selectedIssues, issue],
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-2">Who did you speak with?</h3>
        <div className="space-y-2">
          {residents.map((resident) => (
            <div key={resident.id} className="flex items-center space-x-2">
              <Checkbox
                id={`resident-${resident.id}`}
                checked={resident.selected}
                onCheckedChange={() => toggleResident(resident.id)}
              />
              <Label htmlFor={`resident-${resident.id}`}>{resident.name}</Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-2">Support Level</h3>
        <RadioGroup value={supportLevel} onValueChange={setSupportLevel}>
          <div className="grid grid-cols-2 gap-2">
            {supportLevels.map((level) => (
              <div key={level.value} className="flex items-center space-x-2">
                <RadioGroupItem value={level.value} id={`support-${level.value}`} />
                <Label htmlFor={`support-${level.value}`}>{level.label}</Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-2">Key Issues (Select all that apply)</h3>
        <div className="grid grid-cols-2 gap-2">
          {keyIssues.map((issue) => (
            <div key={issue.value} className="flex items-center space-x-2">
              <Checkbox
                id={`issue-${issue.value}`}
                checked={selectedIssues.includes(issue.value)}
                onCheckedChange={() => toggleIssue(issue.value)}
              />
              <Label htmlFor={`issue-${issue.value}`}>{issue.label}</Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="volunteer"
            checked={willVolunteer}
            onCheckedChange={(checked) => setWillVolunteer(checked as boolean)}
          />
          <Label htmlFor="volunteer">Willing to volunteer</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="donate" checked={willDonate} onCheckedChange={(checked) => setWillDonate(checked as boolean)} />
          <Label htmlFor="donate">Willing to donate</Label>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          placeholder="Enter any additional notes or comments..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-[100px]"
        />
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onSubmit}>
          Cancel
        </Button>
        <Button type="submit">Save Response</Button>
      </div>
    </form>
  )
}
