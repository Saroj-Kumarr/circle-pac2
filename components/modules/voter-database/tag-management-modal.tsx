"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Tag, Trash2 } from "lucide-react";
import type { Voter } from "./types";

interface TagManagementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedVoterIds: string[];
  voterData: Voter[];
}

export function TagManagementModal({
  open,
  onOpenChange,
  selectedVoterIds,
  voterData,
}: TagManagementModalProps) {
  const [activeTab, setActiveTab] = useState("apply");
  const [selectedTag, setSelectedTag] = useState("");
  const [newTagName, setNewTagName] = useState("");
  const [newTagColor, setNewTagColor] = useState("green");
  const [tagAction, setTagAction] = useState("add");

  // Extract all unique tags from voter data
  const allTags = Array.from(new Set(voterData.flatMap((voter) => voter.tags)));

  // Count how many voters have each tag
  const tagCounts = allTags.reduce((acc, tag) => {
    acc[tag] = voterData.filter((voter) => voter.tags.includes(tag)).length;
    return acc;
  }, {} as Record<string, number>);

  // Get selected voters
  const selectedVoters = voterData.filter((voter) =>
    selectedVoterIds.includes(voter.id)
  );

  const handleApplyTags = () => {
    // In a real app, this would update the voter records in the database
    console.log("Applying tag:", selectedTag);
    console.log("Action:", tagAction);
    console.log("To voters:", selectedVoterIds);

    // Close the modal after "applying" tags
    onOpenChange(false);
  };

  const handleCreateTag = () => {
    // In a real app, this would create a new tag in the database
    console.log("Creating new tag:", newTagName);
    console.log("Color:", newTagColor);

    // Reset form
    setNewTagName("");
    setNewTagColor("green");
  };

  const getTagColorClasses = (tag: string) => {
    switch (tag) {
      case "Supporter":
        return "bg-green-50 text-green-700 border-green-200";
      case "Volunteer":
        return "bg-orange-50 text-[#388E3C] border-orange-200";
      case "Undecided":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "Opponent":
        return "bg-red-50 text-red-700 border-red-200";
      case "Donor":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Canvasser":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Senior":
        return "bg-teal-50 text-teal-700 border-teal-200";
      case "Youth":
        return "bg-pink-50 text-pink-700 border-pink-200";
      case "Influential":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Potential Donor":
        return "bg-violet-50 text-violet-700 border-violet-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getColorPreviewClasses = (color: string) => {
    switch (color) {
      case "green":
        return "bg-green-100 border-green-300";
      case "orange":
        return "bg-orange-100 border-orange-300";
      case "yellow":
        return "bg-yellow-100 border-yellow-300";
      case "red":
        return "bg-red-100 border-red-300";
      case "purple":
        return "bg-purple-100 border-purple-300";
      case "blue":
        return "bg-blue-100 border-blue-300";
      case "teal":
        return "bg-teal-100 border-teal-300";
      case "pink":
        return "bg-pink-100 border-pink-300";
      case "indigo":
        return "bg-indigo-100 border-indigo-300";
      case "violet":
        return "bg-violet-100 border-violet-300";
      default:
        return "bg-gray-100 border-gray-300";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Manage Tags</DialogTitle>
          <DialogDescription>
            {selectedVoterIds.length > 0
              ? `Apply or remove tags for ${selectedVoterIds.length} selected voters.`
              : "Create, edit, or manage voter tags."}
          </DialogDescription>
        </DialogHeader>

        <Tabs
          defaultValue="apply"
          className="w-full"
          onValueChange={setActiveTab}
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="apply">Apply Tags</TabsTrigger>
            <TabsTrigger value="create">Create Tag</TabsTrigger>
            <TabsTrigger value="manage">Manage Tags</TabsTrigger>
          </TabsList>

          <TabsContent value="apply" className="space-y-4 py-4">
            {selectedVoterIds.length === 0 ? (
              <div className="text-center py-6">
                <Tag className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm mb-2">No voters selected</p>
                <p className="text-xs text-muted-foreground mb-4">
                  Select voters from the table to apply tags
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <Label>Action</Label>
                  <RadioGroup
                    value={tagAction}
                    onValueChange={setTagAction}
                    className="flex flex-col space-y-1"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="add" id="add-tag" />
                      <Label htmlFor="add-tag">
                        Add tag to selected voters
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="remove" id="remove-tag" />
                      <Label htmlFor="remove-tag">
                        Remove tag from selected voters
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tag-select">Select Tag</Label>
                  <Select value={selectedTag} onValueChange={setSelectedTag}>
                    <SelectTrigger id="tag-select">
                      <SelectValue placeholder="Select a tag" />
                    </SelectTrigger>
                    <SelectContent>
                      {allTags.map((tag) => (
                        <SelectItem key={tag} value={tag}>
                          <div className="flex items-center">
                            <Badge
                              variant="outline"
                              className={getTagColorClasses(tag)}
                            >
                              {tag}
                            </Badge>
                            <span className="ml-2 text-xs text-muted-foreground">
                              ({tagCounts[tag]})
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="border rounded-md p-3 space-y-2">
                  <p className="text-sm font-medium">
                    Selected Voters ({selectedVoterIds.length})
                  </p>
                  <div className="max-h-24 overflow-y-auto">
                    {selectedVoters.slice(0, 5).map((voter) => (
                      <div
                        key={voter.id}
                        className="text-xs py-1 border-b last:border-0"
                      >
                        {voter.name}{" "}
                        <span className="text-muted-foreground">
                          ({voter.id})
                        </span>
                      </div>
                    ))}
                    {selectedVoters.length > 5 && (
                      <div className="text-xs text-muted-foreground pt-1">
                        And {selectedVoters.length - 5} more...
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="create" className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="tag-name">Tag Name</Label>
              <Input
                id="tag-name"
                placeholder="Enter tag name"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Tag Color</Label>
              <div className="grid grid-cols-5 gap-2">
                {[
                  "green",
                  "orange",
                  "yellow",
                  "red",
                  "purple",
                  "blue",
                  "teal",
                  "pink",
                  "indigo",
                  "violet",
                ].map((color) => (
                  <div
                    key={color}
                    className={`h-8 rounded-md border-2 cursor-pointer ${
                      newTagColor === color
                        ? "ring-2 ring-primary ring-offset-2"
                        : ""
                    } ${getColorPreviewClasses(color)}`}
                    onClick={() => setNewTagColor(color)}
                  />
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Badge
                variant="outline"
                className={getColorPreviewClasses(newTagColor)}
              >
                {newTagName || "Tag Preview"}
              </Badge>
            </div>
          </TabsContent>

          <TabsContent value="manage" className="space-y-4 py-4">
            <div className="space-y-2">
              {allTags.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-sm text-muted-foreground">
                    No tags created yet
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {allTags.map((tag) => (
                    <div
                      key={tag}
                      className="flex items-center justify-between p-2 border rounded-md"
                    >
                      <div className="flex items-center">
                        <Badge
                          variant="outline"
                          className={getTagColorClasses(tag)}
                        >
                          {tag}
                        </Badge>
                        <span className="ml-2 text-xs text-muted-foreground">
                          ({tagCounts[tag]} voters)
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Trash2 className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {activeTab === "apply" && selectedVoterIds.length > 0 && (
            <Button onClick={handleApplyTags} disabled={!selectedTag}>
              {tagAction === "add" ? (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Apply Tag
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Remove Tag
                </>
              )}
            </Button>
          )}
          {activeTab === "create" && (
            <Button onClick={handleCreateTag} disabled={!newTagName}>
              <Plus className="mr-2 h-4 w-4" />
              Create Tag
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
