"use client"

import { useState } from "react"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"
import { Plus, GripVertical, Trash2, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import type { Survey } from "./survey-data"

type FormBuilderProps = {
  survey?: Survey
  onCancel: () => void
}

type FormField = {
  id: string
  type: string
  label: string
  required: boolean
  options?: string[]
  placeholder?: string
}

export function FormBuilder({ survey, onCancel }: FormBuilderProps) {
  const [title, setTitle] = useState(survey?.title || "")
  const [description, setDescription] = useState(survey?.description || "")
  const [fields, setFields] = useState<FormField[]>(
    survey?.fields || [
      { id: "1", type: "text", label: "Full Name", required: true, placeholder: "Enter your full name" },
      { id: "2", type: "email", label: "Email", required: true, placeholder: "Enter your email" },
      { id: "3", type: "select", label: "Preferred Party", required: false, options: ["Party A", "Party B", "Other"] },
    ],
  )

  const addField = (type: string) => {
    const newField: FormField = {
      id: Date.now().toString(),
      type,
      label: `New ${type} field`,
      required: false,
    }

    if (type === "select" || type === "radio" || type === "checkbox") {
      newField.options = ["Option 1", "Option 2", "Option 3"]
    }

    setFields([...fields, newField])
  }

  const removeField = (id: string) => {
    setFields(fields.filter((field) => field.id !== id))
  }

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map((field) => (field.id === id ? { ...field, ...updates } : field)))
  }

  const onDragEnd = (result: any) => {
    if (!result.destination) return

    const items = Array.from(fields)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    setFields(items)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{survey ? "Edit Survey" : "Create New Survey"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Survey Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter survey title"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter survey description"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Form Fields</h3>
        <Popover>
          <PopoverTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Field
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-56" align="end">
            <div className="grid gap-2">
              <Button variant="ghost" className="justify-start" onClick={() => addField("text")}>
                Text Field
              </Button>
              <Button variant="ghost" className="justify-start" onClick={() => addField("textarea")}>
                Text Area
              </Button>
              <Button variant="ghost" className="justify-start" onClick={() => addField("select")}>
                Dropdown
              </Button>
              <Button variant="ghost" className="justify-start" onClick={() => addField("radio")}>
                Radio Buttons
              </Button>
              <Button variant="ghost" className="justify-start" onClick={() => addField("checkbox")}>
                Checkboxes
              </Button>
              <Button variant="ghost" className="justify-start" onClick={() => addField("number")}>
                Number
              </Button>
              <Button variant="ghost" className="justify-start" onClick={() => addField("date")}>
                Date
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="form-fields">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
              {fields.map((field, index) => (
                <Draggable key={field.id} draggableId={field.id} index={index}>
                  {(provided) => (
                    <Card ref={provided.innerRef} {...provided.draggableProps} className="border">
                      <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between">
                        <div className="flex items-center">
                          <div {...provided.dragHandleProps} className="mr-2 cursor-grab">
                            <GripVertical className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <CardTitle className="text-base">{field.label}</CardTitle>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Settings className="h-4 w-4" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80" align="end">
                              <div className="grid gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor={`label-${field.id}`}>Field Label</Label>
                                  <Input
                                    id={`label-${field.id}`}
                                    value={field.label}
                                    onChange={(e) => updateField(field.id, { label: e.target.value })}
                                  />
                                </div>
                                {(field.type === "text" ||
                                  field.type === "textarea" ||
                                  field.type === "email" ||
                                  field.type === "number") && (
                                  <div className="space-y-2">
                                    <Label htmlFor={`placeholder-${field.id}`}>Placeholder</Label>
                                    <Input
                                      id={`placeholder-${field.id}`}
                                      value={field.placeholder || ""}
                                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                                    />
                                  </div>
                                )}
                                {(field.type === "select" || field.type === "radio" || field.type === "checkbox") && (
                                  <div className="space-y-2">
                                    <Label>Options</Label>
                                    {field.options?.map((option, i) => (
                                      <div key={i} className="flex items-center space-x-2">
                                        <Input
                                          value={option}
                                          onChange={(e) => {
                                            const newOptions = [...(field.options || [])]
                                            newOptions[i] = e.target.value
                                            updateField(field.id, { options: newOptions })
                                          }}
                                        />
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          onClick={() => {
                                            const newOptions = [...(field.options || [])]
                                            newOptions.splice(i, 1)
                                            updateField(field.id, { options: newOptions })
                                          }}
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    ))}
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => {
                                        const newOptions = [...(field.options || []), "New Option"]
                                        updateField(field.id, { options: newOptions })
                                      }}
                                    >
                                      <Plus className="mr-2 h-4 w-4" /> Add Option
                                    </Button>
                                  </div>
                                )}
                                <div className="flex items-center space-x-2">
                                  <Switch
                                    id={`required-${field.id}`}
                                    checked={field.required}
                                    onCheckedChange={(checked) => updateField(field.id, { required: checked })}
                                  />
                                  <Label htmlFor={`required-${field.id}`}>Required field</Label>
                                </div>
                              </div>
                            </PopoverContent>
                          </Popover>
                          <Button variant="ghost" size="icon" onClick={() => removeField(field.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-2">
                        <div className="text-sm text-muted-foreground">
                          Type: {field.type.charAt(0).toUpperCase() + field.type.slice(1)}
                          {field.required && " • Required"}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <div className="flex justify-end space-x-2">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button>Save Survey</Button>
      </div>
    </div>
  )
}
