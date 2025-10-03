"use client"

import { useState } from "react"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WebsitePreview } from "./website-preview"
import { SectionEditor } from "./section-editor"
import { SeoSettings } from "./seo-settings"
import { AnalyticsSettings } from "./analytics-settings"
import { websiteSections, type WebsiteSection } from "./website-data"
import { Plus, Save, Eye, Code, Settings, Trash2, Globe, Search, BarChart2, Share2 } from "lucide-react"

export function WebsiteBuilder() {
  const [sections, setSections] = useState<WebsiteSection[]>([
    { id: "hero", type: "hero", title: "Campaign Hero", content: "Join us in building a better future", active: true },
    {
      id: "bio",
      type: "bio",
      title: "Candidate Bio",
      content: "Learn about our candidate's background and vision",
      active: true,
    },
  ])
  const [availableSections, setAvailableSections] = useState(websiteSections)
  const [selectedSection, setSelectedSection] = useState<WebsiteSection | null>(null)
  const [previewMode, setPreviewMode] = useState(false)
  const [activeTab, setActiveTab] = useState<"editor" | "seo" | "analytics" | "share">("editor")

  const handleDragEnd = (result: any) => {
    if (!result.destination) return

    const items = Array.from(sections)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    setSections(items)
  }

  const addSection = (section: WebsiteSection) => {
    const newSection = {
      ...section,
      id: `${section.type}-${Date.now()}`,
      active: true,
    }
    setSections([...sections, newSection])
  }

  const removeSection = (id: string) => {
    setSections(sections.filter((section) => section.id !== id))
  }

  const updateSection = (updatedSection: WebsiteSection) => {
    setSections(sections.map((section) => (section.id === updatedSection.id ? updatedSection : section)))
  }

  const renderEditorTab = () => (
    <div className="flex flex-col lg:flex-row h-full">
      {/* Left sidebar - Available sections */}
      <div className="w-full lg:w-64 border-r border-b lg:border-b-0 bg-muted/30 p-4 overflow-y-auto">
        <h3 className="font-medium mb-3">Available Sections</h3>
        <div className="space-y-2">
          {availableSections.map((section) => (
            <Card key={section.type} className="cursor-pointer hover:bg-accent transition-colors">
              <CardContent className="p-3 flex items-center justify-between" onClick={() => addSection(section)}>
                <span>{section.title}</span>
                <Plus className="h-4 w-4" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Middle - Section arrangement */}
      <div className="flex-1 border-r overflow-hidden flex flex-col">
        <div className="p-4 border-b flex justify-between items-center bg-card">
          <h3 className="font-medium">Page Structure</h3>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setPreviewMode(!previewMode)}>
              {previewMode ? <Code className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
              {previewMode ? "Editor" : "Preview"}
            </Button>
            <Button size="sm">
              <Save className="h-4 w-4 mr-1" />
              Save
            </Button>
          </div>
        </div>

        {previewMode ? (
          <div className="flex-1 overflow-y-auto p-4 bg-background">
            <WebsitePreview sections={sections} />
          </div>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="sections">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="flex-1 overflow-y-auto p-4">
                  {sections.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      Add sections from the left sidebar
                    </div>
                  ) : (
                    sections.map((section, index) => (
                      <Draggable key={section.id} draggableId={section.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="mb-3"
                          >
                            <Card className={`border ${selectedSection?.id === section.id ? "border-primary" : ""}`}>
                              <CardContent className="p-3">
                                <div className="flex items-center justify-between">
                                  <div className="font-medium">{section.title}</div>
                                  <div className="flex gap-1">
                                    <Button variant="ghost" size="icon" onClick={() => setSelectedSection(section)}>
                                      <Settings className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" onClick={() => removeSection(section.id)}>
                                      <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        )}
                      </Draggable>
                    ))
                  )}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </div>

      {/* Right sidebar - Section editor */}
      <div className="w-full lg:w-80 bg-muted/30 overflow-y-auto">
        {selectedSection ? (
          <SectionEditor section={selectedSection} onUpdate={updateSection} onClose={() => setSelectedSection(null)} />
        ) : (
          <div className="p-4 text-muted-foreground text-center h-full flex items-center justify-center">
            <div>
              <p>Select a section to edit its content</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)]">
      <Tabs
        defaultValue="editor"
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as any)}
        className="h-full flex flex-col"
      >
        <div className="px-4 border-b">
          <TabsList>
            <TabsTrigger value="editor" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Page Editor
            </TabsTrigger>
            <TabsTrigger value="seo" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              SEO
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart2 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="share" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Publishing
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="editor" className="flex-1 overflow-hidden">
          {renderEditorTab()}
        </TabsContent>

        <TabsContent value="seo" className="p-4 flex-1 overflow-auto">
          <SeoSettings />
        </TabsContent>

        <TabsContent value="analytics" className="p-4 flex-1 overflow-auto">
          <AnalyticsSettings />
        </TabsContent>

        <TabsContent value="share" className="p-4 flex-1 overflow-auto">
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-4">Publish Your Website</h3>
                <p className="text-muted-foreground mb-4">
                  Once you're happy with your website, you can publish it to make it live.
                </p>
                <div className="flex gap-3">
                  <Button>Publish Website</Button>
                  <Button variant="outline">Save as Draft</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-4">Share Your Website</h3>
                <p className="text-muted-foreground mb-4">
                  Share your website on social media or via email to reach more voters.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-blue-500"></div>
                    Facebook
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-sky-400"></div>
                    Twitter
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-pink-500"></div>
                    Instagram
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-blue-700"></div>
                    LinkedIn
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-4">Custom Domain</h3>
                <p className="text-muted-foreground mb-4">Connect your own domain name to your campaign website.</p>
                <Button variant="outline">Connect Domain</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
