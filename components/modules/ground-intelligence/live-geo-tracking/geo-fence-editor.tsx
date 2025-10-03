"use client"

import { useState } from "react"
import { Plus, Edit, Trash2, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { GeoFence } from "./geo-tracking-data"

type GeoFenceEditorProps = {
  geofences: GeoFence[]
}

export function GeoFenceEditor({ geofences }: GeoFenceEditorProps) {
  const [editingFence, setEditingFence] = useState<GeoFence | null>(null)
  const [activeTab, setActiveTab] = useState("list")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Geo-fence Management</h3>
          <p className="text-sm text-muted-foreground">Create and manage geo-fenced areas for field operations</p>
        </div>
        <Button
          onClick={() =>
            setEditingFence({
              id: "new",
              name: "",
              description: "",
              region: "North Delhi",
              radius: 100,
              isActive: true,
              position: { x: 50, y: 50 },
            })
          }
        >
          <Plus className="mr-2 h-4 w-4" /> Create Geo-fence
        </Button>
      </div>

      {editingFence ? (
        <Card>
          <CardHeader>
            <CardTitle>{editingFence.id === "new" ? "Create New Geo-fence" : "Edit Geo-fence"}</CardTitle>
            <CardDescription>Define the area and settings for this geo-fence</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Geo-fence Name</Label>
                <Input
                  id="name"
                  value={editingFence.name}
                  onChange={(e) => setEditingFence({ ...editingFence, name: e.target.value })}
                  placeholder="Enter a name for this geo-fence"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="region">Region</Label>
                <Select
                  value={editingFence.region}
                  onValueChange={(value) => setEditingFence({ ...editingFence, region: value })}
                >
                  <SelectTrigger id="region">
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="North Delhi">North Delhi</SelectItem>
                    <SelectItem value="South Delhi">South Delhi</SelectItem>
                    <SelectItem value="East Delhi">East Delhi</SelectItem>
                    <SelectItem value="West Delhi">West Delhi</SelectItem>
                    <SelectItem value="Central Delhi">Central Delhi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={editingFence.description}
                onChange={(e) => setEditingFence({ ...editingFence, description: e.target.value })}
                placeholder="Enter a description for this geo-fence"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="radius">Radius (meters)</Label>
              <Input
                id="radius"
                type="number"
                value={editingFence.radius}
                onChange={(e) => setEditingFence({ ...editingFence, radius: Number.parseInt(e.target.value) })}
                min={50}
                max={1000}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="active"
                checked={editingFence.isActive}
                onCheckedChange={(checked) => setEditingFence({ ...editingFence, isActive: checked })}
              />
              <Label htmlFor="active">Active</Label>
            </div>

            <div className="rounded-lg border p-4">
              <div className="mb-2 text-sm font-medium">Map Position</div>
              <p className="mb-4 text-sm text-muted-foreground">
                In a real implementation, you would be able to drag and drop the geo-fence on a map.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="position-x">X Position (%)</Label>
                  <Input
                    id="position-x"
                    type="number"
                    value={editingFence.position.x}
                    onChange={(e) =>
                      setEditingFence({
                        ...editingFence,
                        position: { ...editingFence.position, x: Number.parseInt(e.target.value) },
                      })
                    }
                    min={0}
                    max={100}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position-y">Y Position (%)</Label>
                  <Input
                    id="position-y"
                    type="number"
                    value={editingFence.position.y}
                    onChange={(e) =>
                      setEditingFence({
                        ...editingFence,
                        position: { ...editingFence.position, y: Number.parseInt(e.target.value) },
                      })
                    }
                    min={0}
                    max={100}
                  />
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setEditingFence(null)}>
              Cancel
            </Button>
            <Button onClick={() => setEditingFence(null)}>Save Geo-fence</Button>
          </CardFooter>
        </Card>
      ) : (
        <Tabs defaultValue="list" value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
          </TabsList>
          <TabsContent value="list" className="mt-6">
            <div className="rounded-md border">
              <div className="grid grid-cols-6 border-b bg-muted/50 px-4 py-2 text-sm font-medium">
                <div className="col-span-2">Name</div>
                <div>Region</div>
                <div>Radius</div>
                <div>Status</div>
                <div className="text-right">Actions</div>
              </div>
              {geofences.map((fence) => (
                <div key={fence.id} className="grid grid-cols-6 items-center border-b px-4 py-3 last:border-0">
                  <div className="col-span-2">
                    <div className="font-medium">{fence.name}</div>
                    <div className="text-sm text-muted-foreground">{fence.description}</div>
                  </div>
                  <div>{fence.region}</div>
                  <div>{fence.radius}m</div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${fence.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}
                    >
                      {fence.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => setEditingFence(fence)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="map" className="mt-6">
            <div className="h-[400px] rounded-lg border bg-muted/20">
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto h-10 w-10 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    In a real implementation, this would show an interactive map with all geo-fences.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
