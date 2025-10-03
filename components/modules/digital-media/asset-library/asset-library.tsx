"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { assetData, type MediaAsset } from "./asset-data";
import {
  Search,
  Upload,
  Grid2X2,
  List,
  Filter,
  Plus,
  ImageIcon,
  FileVideo,
  FileText,
  MoreVertical,
  Download,
  Copy,
  Tag,
} from "lucide-react";

export function AssetLibrary() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("images");
  const [assets, setAssets] = useState<MediaAsset[]>(assetData.assets);
  const [showUploadDialog, setShowUploadDialog] = useState(false);

  const filteredAssets = assets.filter((asset) => {
    // Filter by tab
    if (selectedTab !== "all" && asset.type !== selectedTab) return false;

    // Filter by search term
    return (
      asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      asset.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getAssetIcon = (type: string) => {
    switch (type) {
      case "images":
        return <ImageIcon className="h-4 w-4" />;
      case "videos":
        return <FileVideo className="h-4 w-4" />;
      case "documents":
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getAssetTypeColor = (type: string) => {
    switch (type) {
      case "images":
        return "bg-blue-100 text-blue-800";
      case "videos":
        return "bg-purple-100 text-purple-800";
      case "documents":
        return "bg-amber-100 text-[#4CAF50]";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)]">
      <div className="p-4 border-b flex justify-between items-center bg-card">
        <h3 className="font-medium">Asset Library</h3>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
          >
            {viewMode === "grid" ? (
              <List className="h-4 w-4" />
            ) : (
              <Grid2X2 className="h-4 w-4" />
            )}
          </Button>
          <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Upload className="h-4 w-4 mr-1" />
                Upload
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Asset</DialogTitle>
                <DialogDescription>
                  Upload new media assets to your campaign library.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Drag and drop your files here, or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Supports images, videos, and documents up to 50MB
                  </p>
                  <Button variant="outline" size="sm">
                    Choose Files
                  </Button>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Enter asset title" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Enter asset description"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="tags">Tags (comma separated)</Label>
                  <Input id="tags" placeholder="campaign, logo, header" />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setShowUploadDialog(false)}
                >
                  Cancel
                </Button>
                <Button>Upload Asset</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="p-4 border-b bg-muted/30">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full sm:w-[300px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search assets..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Select defaultValue="newest">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="a-z">Name (A-Z)</SelectItem>
                <SelectItem value="z-a">Name (Z-A)</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Tabs
        defaultValue="all"
        value={selectedTab}
        onValueChange={setSelectedTab}
        className="flex-1 flex flex-col"
      >
        <div className="border-b px-4">
          <TabsList className="mt-2">
            <TabsTrigger value="all">All Assets</TabsTrigger>
            <TabsTrigger value="images">Images</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          value={selectedTab}
          className="flex-1 overflow-auto p-4 pt-0"
        >
          {filteredAssets.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-8">
              <div className="rounded-full bg-muted w-12 h-12 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-2">No assets found</h3>
              <p className="text-sm text-muted-foreground text-center mb-4">
                Try adjusting your search or filters, or upload a new asset.
              </p>
              <DialogTrigger asChild>
                <Button onClick={() => setShowUploadDialog(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Upload Asset
                </Button>
              </DialogTrigger>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
              {filteredAssets.map((asset) => (
                <Card key={asset.id} className="overflow-hidden">
                  <div className="relative group">
                    {asset.type === "images" ? (
                      <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                        <img
                          src={asset.url || "/placeholder.svg"}
                          alt={asset.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : asset.type === "videos" ? (
                      <div className="aspect-video bg-muted flex items-center justify-center">
                        <FileVideo className="h-12 w-12 text-muted-foreground" />
                      </div>
                    ) : (
                      <div className="aspect-video bg-muted flex items-center justify-center">
                        <FileText className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button
                        variant="secondary"
                        size="icon"
                        className="h-8 w-8"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="secondary"
                        size="icon"
                        className="h-8 w-8"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">
                          {asset.title}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {asset.dateAdded}
                        </div>
                      </div>
                      <div className="flex shrink-0">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <Badge
                        variant="secondary"
                        className={getAssetTypeColor(asset.type)}
                      >
                        {asset.type}
                      </Badge>
                      {asset.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {asset.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{asset.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="mt-4 border rounded-md divide-y">
              {filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="flex items-center p-3 hover:bg-muted/50"
                >
                  <div className="mr-3 flex-shrink-0">
                    {asset.type === "images" ? (
                      <div className="h-12 w-12 rounded bg-muted overflow-hidden">
                        <img
                          src={asset.url || "/placeholder.svg"}
                          alt={asset.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-12 w-12 rounded bg-muted flex items-center justify-center">
                        {getAssetIcon(asset.type)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{asset.title}</div>
                    <div className="text-sm text-muted-foreground truncate">
                      {asset.description}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${getAssetTypeColor(asset.type)}`}
                      >
                        {asset.type}
                      </Badge>
                      <div className="text-xs text-muted-foreground">
                        {asset.dateAdded}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Tag className="h-3 w-3 mr-1" />
                        {asset.tags.slice(0, 3).join(", ")}
                        {asset.tags.length > 3 && ` +${asset.tags.length - 3}`}
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
