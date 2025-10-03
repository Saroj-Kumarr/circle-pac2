"use client"

import type React from "react"

import { useState } from "react"
import type { WebsiteSection } from "./website-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { X, Plus, Trash2 } from "lucide-react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface SectionEditorProps {
  section: WebsiteSection
  onUpdate: (section: WebsiteSection) => void
  onClose: () => void
}

export function SectionEditor({ section, onUpdate, onClose }: SectionEditorProps) {
  const [editedSection, setEditedSection] = useState<WebsiteSection>({ ...section })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEditedSection({
      ...editedSection,
      [e.target.name]: e.target.value,
    })
  }

  const handleItemChange = (index: number, field: string, value: string) => {
    if (!editedSection.items) return

    const updatedItems = [...editedSection.items]
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    }

    setEditedSection({
      ...editedSection,
      items: updatedItems,
    })
  }

  const addItem = () => {
    if (!editedSection.items) {
      setEditedSection({
        ...editedSection,
        items: [{ title: "New Item", description: "Description" }],
      })
    } else {
      setEditedSection({
        ...editedSection,
        items: [...editedSection.items, { title: "New Item", description: "Description" }],
      })
    }
  }

  const removeItem = (index: number) => {
    if (!editedSection.items) return

    const updatedItems = [...editedSection.items]
    updatedItems.splice(index, 1)

    setEditedSection({
      ...editedSection,
      items: updatedItems,
    })
  }

  const handleSave = () => {
    onUpdate(editedSection)
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium">Edit {section.title}</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="title">Section Title</Label>
          <Input id="title" name="title" value={editedSection.title} onChange={handleChange} />
        </div>

        <div>
          <Label htmlFor="content">Content</Label>
          <Textarea id="content" name="content" value={editedSection.content} onChange={handleChange} rows={4} />
        </div>

        {(editedSection.type === "hero" || editedSection.type === "bio") && (
          <div>
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              name="imageUrl"
              value={editedSection.imageUrl || ""}
              onChange={handleChange}
              placeholder="Enter image URL or path"
            />
          </div>
        )}

        {(editedSection.type === "hero" || editedSection.type === "donate") && (
          <>
            <div>
              <Label htmlFor="buttonText">Button Text</Label>
              <Input id="buttonText" name="buttonText" value={editedSection.buttonText || ""} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="buttonUrl">Button URL</Label>
              <Input id="buttonUrl" name="buttonUrl" value={editedSection.buttonUrl || ""} onChange={handleChange} />
            </div>
          </>
        )}

        <div>
          <Label htmlFor="backgroundColor">Background Color</Label>
          <div className="flex gap-2">
            <Input
              id="backgroundColor"
              name="backgroundColor"
              value={editedSection.backgroundColor || "#ffffff"}
              onChange={handleChange}
            />
            <input
              type="color"
              value={editedSection.backgroundColor || "#ffffff"}
              onChange={(e) =>
                setEditedSection({
                  ...editedSection,
                  backgroundColor: e.target.value,
                })
              }
              className="w-10 h-10 p-1 border rounded"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="textColor">Text Color</Label>
          <div className="flex gap-2">
            <Input
              id="textColor"
              name="textColor"
              value={editedSection.textColor || "#000000"}
              onChange={handleChange}
            />
            <input
              type="color"
              value={editedSection.textColor || "#000000"}
              onChange={(e) =>
                setEditedSection({
                  ...editedSection,
                  textColor: e.target.value,
                })
              }
              className="w-10 h-10 p-1 border rounded"
            />
          </div>
        </div>

        <div>
          <Label>Alignment</Label>
          <RadioGroup
            value={editedSection.alignment || "left"}
            onValueChange={(value) =>
              setEditedSection({
                ...editedSection,
                alignment: value as "left" | "center" | "right",
              })
            }
            className="flex space-x-2 mt-1"
          >
            <div className="flex items-center space-x-1">
              <RadioGroupItem value="left" id="left" />
              <Label htmlFor="left">Left</Label>
            </div>
            <div className="flex items-center space-x-1">
              <RadioGroupItem value="center" id="center" />
              <Label htmlFor="center">Center</Label>
            </div>
            <div className="flex items-center space-x-1">
              <RadioGroupItem value="right" id="right" />
              <Label htmlFor="right">Right</Label>
            </div>
          </RadioGroup>
        </div>

        {(editedSection.type === "issues" ||
          editedSection.type === "events" ||
          editedSection.type === "testimonials") && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Items</Label>
              <Button variant="outline" size="sm" onClick={addItem} className="h-8 px-2">
                <Plus className="h-3.5 w-3.5 mr-1" />
                Add Item
              </Button>
            </div>

            {editedSection.items &&
              editedSection.items.map((item, index) => (
                <div key={index} className="border p-3 rounded-md mb-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Item {index + 1}</span>
                    <Button variant="ghost" size="icon" onClick={() => removeItem(index)} className="h-6 w-6">
                      <Trash2 className="h-3.5 w-3.5 text-destructive" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <Label htmlFor={`item-${index}-title`} className="text-xs">
                        Title
                      </Label>
                      <Input
                        id={`item-${index}-title`}
                        value={item.title}
                        onChange={(e) => handleItemChange(index, "title", e.target.value)}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`item-${index}-description`} className="text-xs">
                        Description
                      </Label>
                      <Textarea
                        id={`item-${index}-description`}
                        value={item.description}
                        onChange={(e) => handleItemChange(index, "description", e.target.value)}
                        className="text-sm"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}

        <div className="pt-4 flex justify-end">
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </div>
  )
}
