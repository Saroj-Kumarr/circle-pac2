"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import type { Voter } from "./types"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"

interface FilterSidebarProps {
  filters: {
    ward: string[]
    booth: string[]
    tags: string[]
    status: string[]
    ageRange: number[]
    lastContactRange: string[]
  }
  setFilters: (filters: any) => void
  voterData: Voter[]
}

export function FilterSidebar({ filters, setFilters, voterData }: FilterSidebarProps) {
  // Extract unique values from voter data
  const [uniqueWards, setUniqueWards] = useState<string[]>([])
  const [uniqueBooths, setUniqueBooths] = useState<string[]>([])
  const [uniqueTags, setUniqueTags] = useState<string[]>([])

  useEffect(() => {
    const wards = Array.from(new Set(voterData.map((voter) => voter.ward)))
    const booths = Array.from(new Set(voterData.map((voter) => voter.booth)))

    const tags = Array.from(new Set(voterData.flatMap((voter) => voter.tags)))

    setUniqueWards(wards)
    setUniqueBooths(booths)
    setUniqueTags(tags)
  }, [voterData])

  const handleWardChange = (ward: string, checked: boolean) => {
    if (checked) {
      setFilters({ ...filters, ward: [...filters.ward, ward] })
    } else {
      setFilters({ ...filters, ward: filters.ward.filter((w) => w !== ward) })
    }
  }

  const handleBoothChange = (booth: string, checked: boolean) => {
    if (checked) {
      setFilters({ ...filters, booth: [...filters.booth, booth] })
    } else {
      setFilters({ ...filters, booth: filters.booth.filter((b) => b !== booth) })
    }
  }

  const handleTagChange = (tag: string, checked: boolean) => {
    if (checked) {
      setFilters({ ...filters, tags: [...filters.tags, tag] })
    } else {
      setFilters({ ...filters, tags: filters.tags.filter((t) => t !== tag) })
    }
  }

  const handleStatusChange = (status: string, checked: boolean) => {
    if (checked) {
      setFilters({ ...filters, status: [...filters.status, status] })
    } else {
      setFilters({ ...filters, status: filters.status.filter((s) => s !== status) })
    }
  }

  const handleAgeRangeChange = (value: number[]) => {
    setFilters({ ...filters, ageRange: value })
  }

  const handleFromDateChange = (date: Date | undefined) => {
    if (date) {
      const dateStr = format(date, "yyyy-MM-dd")
      setFilters({
        ...filters,
        lastContactRange: [dateStr, filters.lastContactRange[1]],
      })
    }
  }

  const handleToDateChange = (date: Date | undefined) => {
    if (date) {
      const dateStr = format(date, "yyyy-MM-dd")
      setFilters({
        ...filters,
        lastContactRange: [filters.lastContactRange[0], dateStr],
      })
    }
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Filter Voters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Accordion type="multiple" defaultValue={["ward", "tags", "age"]}>
          <AccordionItem value="ward">
            <AccordionTrigger className="text-sm font-medium">Ward</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 mt-2">
                {uniqueWards.map((ward) => (
                  <div key={ward} className="flex items-center space-x-2">
                    <Checkbox
                      id={`ward-${ward}`}
                      checked={filters.ward.includes(ward)}
                      onCheckedChange={(checked) => handleWardChange(ward, checked === true)}
                    />
                    <Label htmlFor={`ward-${ward}`} className="text-sm">
                      {ward}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="booth">
            <AccordionTrigger className="text-sm font-medium">Booth</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 mt-2">
                {uniqueBooths.map((booth) => (
                  <div key={booth} className="flex items-center space-x-2">
                    <Checkbox
                      id={`booth-${booth}`}
                      checked={filters.booth.includes(booth)}
                      onCheckedChange={(checked) => handleBoothChange(booth, checked === true)}
                    />
                    <Label htmlFor={`booth-${booth}`} className="text-sm">
                      {booth}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="tags">
            <AccordionTrigger className="text-sm font-medium">Tags</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 mt-2">
                {uniqueTags.map((tag) => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox
                      id={`tag-${tag}`}
                      checked={filters.tags.includes(tag)}
                      onCheckedChange={(checked) => handleTagChange(tag, checked === true)}
                    />
                    <Label htmlFor={`tag-${tag}`} className="text-sm">
                      {tag}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="status">
            <AccordionTrigger className="text-sm font-medium">Status</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 mt-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="status-active"
                    checked={filters.status.includes("active")}
                    onCheckedChange={(checked) => handleStatusChange("active", checked === true)}
                  />
                  <Label htmlFor="status-active" className="text-sm">
                    Active
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="status-inactive"
                    checked={filters.status.includes("inactive")}
                    onCheckedChange={(checked) => handleStatusChange("inactive", checked === true)}
                  />
                  <Label htmlFor="status-inactive" className="text-sm">
                    Inactive
                  </Label>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="age">
            <AccordionTrigger className="text-sm font-medium">Age Range</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 mt-2">
                <div className="flex justify-between">
                  <span className="text-sm">{filters.ageRange[0]} years</span>
                  <span className="text-sm">{filters.ageRange[1]} years</span>
                </div>
                <Slider
                  defaultValue={[18, 90]}
                  min={18}
                  max={90}
                  step={1}
                  value={filters.ageRange}
                  onValueChange={handleAgeRangeChange}
                  className="w-full"
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="lastContact">
            <AccordionTrigger className="text-sm font-medium">Last Contact Date</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 mt-2">
                <div className="space-y-2">
                  <Label htmlFor="from-date" className="text-sm">
                    From
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal" id="from-date">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {filters.lastContactRange[0] ? (
                          format(new Date(filters.lastContactRange[0]), "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={filters.lastContactRange[0] ? new Date(filters.lastContactRange[0]) : undefined}
                        onSelect={handleFromDateChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="to-date" className="text-sm">
                    To
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal" id="to-date">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {filters.lastContactRange[1] ? (
                          format(new Date(filters.lastContactRange[1]), "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={filters.lastContactRange[1] ? new Date(filters.lastContactRange[1]) : undefined}
                        onSelect={handleToDateChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            setFilters({
              ward: [],
              booth: [],
              tags: [],
              status: [],
              ageRange: [18, 90],
              lastContactRange: ["", ""],
            })
          }}
        >
          Clear All Filters
        </Button>
      </CardContent>
    </Card>
  )
}
