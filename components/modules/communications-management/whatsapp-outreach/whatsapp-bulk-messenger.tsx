"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { verifiedLists, messageTemplates } from "./whatsapp-data"
import { MessageCircle, ImageIcon, Paperclip, Clock, Send } from "lucide-react"
import { Switch } from "@/components/ui/switch"

export default function WhatsappBulkMessenger() {
  const [selectedList, setSelectedList] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [messageText, setMessageText] = useState("")
  const [scheduleEnabled, setScheduleEnabled] = useState(false)

  const handleTemplateChange = (value: string) => {
    setSelectedTemplate(value)
    const template = messageTemplates.find((t) => t.id === value)
    if (template) {
      setMessageText(template.content)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-4 md:col-span-2">
          <div>
            <Label htmlFor="contact-list">Select Contact List</Label>
            <Select value={selectedList} onValueChange={setSelectedList}>
              <SelectTrigger id="contact-list" className="mt-1">
                <SelectValue placeholder="Select a verified list" />
              </SelectTrigger>
              <SelectContent>
                {verifiedLists.map((list) => (
                  <SelectItem key={list.id} value={list.id}>
                    {list.name} ({list.verified} verified)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message-template">Message Template</Label>
            <Select value={selectedTemplate} onValueChange={handleTemplateChange}>
              <SelectTrigger id="message-template" className="mt-1">
                <SelectValue placeholder="Select a template or create new" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Create New Message</SelectItem>
                {messageTemplates.map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message-content">Message Content</Label>
            <Tabs defaultValue="text" className="mt-1">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="text" className="flex items-center gap-1">
                  <MessageCircle className="h-3 w-3" />
                  <span>Text</span>
                </TabsTrigger>
                <TabsTrigger value="media" className="flex items-center gap-1">
                  <ImageIcon className="h-3 w-3" />
                  <span>Media</span>
                </TabsTrigger>
                <TabsTrigger value="attachment" className="flex items-center gap-1">
                  <Paperclip className="h-3 w-3" />
                  <span>Files</span>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="text" className="mt-2">
                <Textarea
                  id="message-content"
                  placeholder="Type your message here..."
                  className="min-h-[200px]"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Use {"{first_name}"} and {"{last_name}"} for personalization
                </p>
              </TabsContent>
              <TabsContent value="media" className="mt-2">
                <div className="border border-dashed rounded-md p-6 text-center">
                  <ImageIcon className="h-8 w-8 mx-auto text-muted-foreground" />
                  <p className="mt-2 text-sm font-medium">Drag and drop images or videos</p>
                  <p className="text-xs text-muted-foreground mt-1">Supports JPG, PNG, GIF, MP4</p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Select Files
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="attachment" className="mt-2">
                <div className="border border-dashed rounded-md p-6 text-center">
                  <Paperclip className="h-8 w-8 mx-auto text-muted-foreground" />
                  <p className="mt-2 text-sm font-medium">Attach documents or files</p>
                  <p className="text-xs text-muted-foreground mt-1">Supports PDF, DOC, XLS, ZIP (up to 16MB)</p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Select Files
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-3">Message Preview</h3>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">
                  WA
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-xs font-medium text-green-800">WhatsApp Business</p>
                  <div className="bg-white p-3 rounded-lg text-sm shadow-sm">
                    {messageText || "Your message preview will appear here"}
                  </div>
                  <p className="text-[10px] text-muted-foreground">Delivered • Read</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="schedule-toggle" className="text-sm">
                  Schedule Message
                </Label>
              </div>
              <Switch id="schedule-toggle" checked={scheduleEnabled} onCheckedChange={setScheduleEnabled} />
            </div>

            {scheduleEnabled && (
              <div className="space-y-2">
                <Label htmlFor="schedule-date" className="text-xs">
                  Date & Time
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input id="schedule-date" type="date" className="text-xs" />
                  <Input id="schedule-time" type="time" className="text-xs" />
                </div>
              </div>
            )}

            <Button className="w-full mt-4" disabled={!selectedList || !messageText}>
              <Send className="h-4 w-4 mr-2" />
              {scheduleEnabled ? "Schedule Message" : "Send Now"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
