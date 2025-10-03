"use client"

import { useState } from "react"
import { Search, Filter, Download, ImageIcon, Info, MapPin, Calendar, Grid3X3, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { photos } from "./field-reporting-data"

export function PhotoUploads() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [viewMode, setViewMode] = useState("grid")
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof photos)[0] | null>(null)

  const filteredPhotos = photos.filter(
    (photo) =>
      (selectedCategory === "all" || photo.category === selectedCategory) &&
      (selectedRegion === "all" || photo.region === selectedRegion) &&
      (photo.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
        photo.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        photo.agentName.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Field Photo Evidence</h3>
          <p className="text-sm text-muted-foreground">Photos uploaded by field agents</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}>
            {viewMode === "grid" ? (
              <>
                <LayoutGrid className="mr-2 h-4 w-4" /> Grid View
              </>
            ) : (
              <>
                <Grid3X3 className="mr-2 h-4 w-4" /> List View
              </>
            )}
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-x-4 md:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search photos..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="event">Event</SelectItem>
              <SelectItem value="booth">Booth</SelectItem>
              <SelectItem value="campaign">Campaign Material</SelectItem>
              <SelectItem value="issue">Local Issue</SelectItem>
              <SelectItem value="meeting">Meeting</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="North Delhi">North Delhi</SelectItem>
              <SelectItem value="South Delhi">South Delhi</SelectItem>
              <SelectItem value="East Delhi">East Delhi</SelectItem>
              <SelectItem value="West Delhi">West Delhi</SelectItem>
              <SelectItem value="Central Delhi">Central Delhi</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="group relative cursor-pointer overflow-hidden rounded-lg"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img
                src={photo.url || "/placeholder.svg"}
                alt={photo.caption}
                className="h-48 w-full object-cover transition-transform duration-200 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <p className="text-sm font-medium line-clamp-1">{photo.caption}</p>
                <p className="text-xs opacity-80">{photo.agentName}</p>
              </div>
              <Badge className="absolute right-2 top-2" variant={photo.verified ? "default" : "outline"}>
                {photo.verified ? "Verified" : "Unverified"}
              </Badge>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-md border">
          <div className="grid grid-cols-7 border-b bg-muted/50 px-4 py-2 text-sm font-medium">
            <div className="col-span-2">Photo</div>
            <div className="col-span-2">Details</div>
            <div>Category</div>
            <div>Region</div>
            <div>Date</div>
          </div>
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="grid grid-cols-7 items-center border-b px-4 py-3 last:border-0 hover:bg-muted/20"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="col-span-2 flex items-center space-x-3">
                <img
                  src={photo.url || "/placeholder.svg"}
                  alt={photo.caption}
                  className="h-16 w-16 rounded-md object-cover"
                />
                <div>
                  <p className="font-medium line-clamp-1">{photo.caption}</p>
                  <p className="text-sm text-muted-foreground">{photo.agentName}</p>
                </div>
              </div>
              <div className="col-span-2">
                <p className="text-sm line-clamp-2">{photo.description}</p>
                <p className="text-xs text-muted-foreground">{photo.location}</p>
              </div>
              <div>
                <Badge variant="outline">{photo.category}</Badge>
              </div>
              <div className="text-sm">{photo.region}</div>
              <div className="text-sm">{photo.date}</div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={!!selectedPhoto} onOpenChange={(open) => !open && setSelectedPhoto(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedPhoto?.caption}</DialogTitle>
            <DialogDescription>
              Uploaded by {selectedPhoto?.agentName} on {selectedPhoto?.date}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 md:grid-cols-5">
            <div className="md:col-span-3">
              <img
                src={selectedPhoto?.url || "/placeholder.svg"}
                alt={selectedPhoto?.caption}
                className="w-full rounded-lg object-cover"
              />
            </div>
            <div className="space-y-4 md:col-span-2">
              <div>
                <h4 className="mb-1 text-sm font-medium">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedPhoto?.description}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedPhoto?.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedPhoto?.date}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedPhoto?.category}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Info className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedPhoto?.verified ? "Verified" : "Unverified"}</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1">
                  <Download className="mr-2 h-4 w-4" /> Download
                </Button>
                {!selectedPhoto?.verified && <Button className="flex-1">Verify Photo</Button>}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
