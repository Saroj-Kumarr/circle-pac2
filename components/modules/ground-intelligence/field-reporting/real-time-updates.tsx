"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Bell,
  MessageSquare,
  MapPin,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { updates } from "./field-reporting-data";

export function RealTimeUpdates() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState("Just now");

  const filteredUpdates = updates.filter(
    (update) =>
      (selectedType === "all" || update.type === selectedType) &&
      (selectedRegion === "all" || update.region === selectedRegion) &&
      (update.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        update.agentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        update.location.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const minutes = Math.floor(Math.random() * 5) + 1;
      setLastRefreshed(`${minutes} min${minutes > 1 ? "s" : ""} ago`);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleReply = (updateId: string) => {
    if (replyingTo === updateId) {
      // Submit reply logic would go here
      setReplyingTo(null);
      setReplyText("");
    } else {
      setReplyingTo(updateId);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "info":
        return <MessageSquare className="h-5 w-5 text-blue-500" />;
      case "location":
        return <MapPin className="h-5 w-5 text-green-500" />;
      case "alert":
        return <AlertTriangle className="h-5 w-5 text-[#4CAF50]" />;
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <MessageSquare className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Real-time Field Updates</h3>
          <p className="text-sm text-muted-foreground">
            Live updates from field agents
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <RefreshCw className="h-4 w-4" />
          <span>Last refreshed: {lastRefreshed}</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLastRefreshed("Just now")}
          >
            Refresh
          </Button>
        </div>
      </div>

      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-x-4 md:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search updates..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Update type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="info">Information</SelectItem>
              <SelectItem value="location">Location</SelectItem>
              <SelectItem value="alert">Alert</SelectItem>
              <SelectItem value="success">Success</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-[150px]">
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

      <div className="space-y-4">
        {filteredUpdates.length > 0 ? (
          filteredUpdates.map((update) => (
            <Card
              key={update.id}
              className={update.priority === "high" ? "border-red-300" : ""}
            >
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Avatar>
                      <AvatarImage
                        src={update.agentAvatar || "/placeholder.svg"}
                        alt={update.agentName}
                      />
                      <AvatarFallback>
                        {update.agentName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">
                        {update.agentName}
                      </CardTitle>
                      <CardDescription>{update.region}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {update.priority === "high" && (
                      <Badge variant="destructive">High Priority</Badge>
                    )}
                    <Badge variant="outline">{update.time}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="mb-2 flex items-center space-x-2">
                  {getTypeIcon(update.type)}
                  <span className="text-sm font-medium">
                    {update.type.charAt(0).toUpperCase() + update.type.slice(1)}{" "}
                    Update
                  </span>
                  <span className="text-sm text-muted-foreground">
                    from {update.location}
                  </span>
                </div>
                <p className="text-sm">{update.message}</p>
                {update.image && (
                  <div className="mt-3">
                    <img
                      src={update.image || "/placeholder.svg"}
                      alt="Update image"
                      className="rounded-md"
                    />
                  </div>
                )}
                <div className="mt-4 flex justify-end space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                    onClick={() => handleReply(update.id)}
                  >
                    <MessageSquare className="mr-1 h-3 w-3" />
                    {replyingTo === update.id ? "Send Reply" : "Reply"}
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    <Bell className="mr-1 h-3 w-3" />
                    Notify HQ
                  </Button>
                </div>
                {replyingTo === update.id && (
                  <div className="mt-3">
                    <Textarea
                      placeholder="Type your reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="mb-2"
                    />
                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setReplyingTo(null)}
                      >
                        Cancel
                      </Button>
                      <Button size="sm">Send</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed">
            <p className="text-sm text-muted-foreground">No updates found</p>
          </div>
        )}
      </div>
    </div>
  );
}
